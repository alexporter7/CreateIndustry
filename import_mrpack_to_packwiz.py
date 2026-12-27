#!/usr/bin/env python3
"""Import enabled Modrinth mods from a .mrpack archive into a packwiz directory."""

import argparse
import json
import re
import shutil
import subprocess
import sys
import zipfile
from pathlib import Path

MODRINTH_URL_RE = re.compile(
    r"cdn\.modrinth\.com/data/([^/]+)/versions/([^/]+)/"
)


def find_latest_mrpack(versions_dir: Path) -> Path:
    packs = sorted(versions_dir.glob("*.mrpack"))
    if not packs:
        raise FileNotFoundError(f"No .mrpack files found in {versions_dir}")
    return packs[-1]


def parse_mrpack(mrpack_path: Path, include_disabled: bool):
    modrinth_entries = []
    skipped_disabled = []
    unmatched_entries = []
    override_enabled = []
    override_disabled = []

    with zipfile.ZipFile(mrpack_path, "r") as z:
        idx = json.loads(z.read("modrinth.index.json").decode("utf-8"))
        for entry in idx.get("files", []):
            rel_path = entry.get("path", "")
            filename = rel_path.split("/")[-1]
            is_disabled = filename.endswith(".disabled")
            if is_disabled and not include_disabled:
                skipped_disabled.append(filename)
                continue

            pid = vid = None
            for url in entry.get("downloads", []):
                m = MODRINTH_URL_RE.search(url)
                if m:
                    pid, vid = m.group(1), m.group(2)
                    break

            if pid and vid:
                modrinth_entries.append(
                    {
                        "filename": filename,
                        "project_id": pid,
                        "version_id": vid,
                        "env": entry.get("env", {}),
                    }
                )
            else:
                unmatched_entries.append(rel_path)

        for name in sorted(z.namelist()):
            if name.startswith("overrides/mods/") and not name.endswith("/"):
                fn = name.split("/")[-1]
                if fn.endswith(".disabled"):
                    override_disabled.append(fn)
                else:
                    override_enabled.append(fn)

    return {
        "index": idx,
        "modrinth": modrinth_entries,
        "skipped_disabled": skipped_disabled,
        "unmatched": unmatched_entries,
        "override_enabled": override_enabled,
        "override_disabled": override_disabled,
    }


def main() -> int:
    root = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Import Modrinth mods from a .mrpack archive into a packwiz pack."
    )
    parser.add_argument(
        "--mrpack",
        type=Path,
        default=None,
        help="Path to the .mrpack file. Defaults to the latest archive in versions/.",
    )
    parser.add_argument(
        "--pack-dir",
        type=Path,
        default=root / "pack",
        help="Path to the initialized packwiz directory containing pack.toml.",
    )
    parser.add_argument(
        "--include-disabled",
        action="store_true",
        help="Also import mods whose paths end with .disabled.",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Print the packwiz commands without executing them.",
    )
    parser.add_argument(
        "--skip-refresh",
        action="store_true",
        help="Skip running packwiz refresh after importing.",
    )
    args = parser.parse_args()

    mrpack_path = args.mrpack or find_latest_mrpack(root / "versions")
    if not mrpack_path.exists():
        print(f"Error: .mrpack file not found: {mrpack_path}", file=sys.stderr)
        return 1

    pack_dir = args.pack_dir.resolve()
    if not args.dry_run:
        if shutil.which("packwiz") is None:
            print(
                "Error: packwiz is not on PATH. Install packwiz first and retry.",
                file=sys.stderr,
            )
            return 1
        if not (pack_dir / "pack.toml").exists():
            print(
                f"Error: {pack_dir / 'pack.toml'} does not exist. Run 'packwiz init' in {pack_dir} first.",
                file=sys.stderr,
            )
            return 1

    parsed = parse_mrpack(mrpack_path, args.include_disabled)
    mods = parsed["modrinth"]
    print(f"Archive: {mrpack_path.name}")
    print(f"Target packwiz folder: {pack_dir}")
    print(
        f"Modrinth mods to import: {len(mods)} "
        f"(skipped {len(parsed['skipped_disabled'])} disabled)"
    )

    if parsed["unmatched"]:
        print("\nEntries without Modrinth CDN URLs:")
        for u in parsed["unmatched"]:
            print(f"  - {u}")

    failures = []
    for i, mod in enumerate(mods, start=1):
        cmd = [
            "packwiz",
            "modrinth",
            "add",
            "--project-id",
            mod["project_id"],
            "--version-id",
            mod["version_id"],
            "--yes",
        ]
        prefix = f"[{i}/{len(mods)}] {mod['filename']}"
        if args.dry_run:
            print(f"DRY RUN {prefix} -> {' '.join(cmd)}")
            continue

        print(f"Importing {prefix}...")
        proc = subprocess.run(
            cmd,
            cwd=str(pack_dir),
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
        )
        if proc.returncode != 0:
            err = (proc.stderr or proc.stdout).strip()
            print(f"  FAILED: {err}", file=sys.stderr)
            failures.append((mod["filename"], mod["project_id"], mod["version_id"], err))

    if not args.dry_run and not args.skip_refresh:
        print("\nRunning packwiz refresh...")
        ref = subprocess.run(
            ["packwiz", "refresh"],
            cwd=str(pack_dir),
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
        )
        if ref.returncode != 0:
            print(f"packwiz refresh failed: {(ref.stderr or ref.stdout).strip()}", file=sys.stderr)
            return 1

    print("\nManual override jars in overrides/mods/ (add with 'packwiz cf add' or 'packwiz url add'):")
    for fn in parsed["override_enabled"]:
        print(f"  + {fn}")
    if parsed["override_disabled"]:
        print("Disabled override jars skipped:")
        for fn in parsed["override_disabled"]:
            print(f"  - {fn}")

    if failures:
        print(f"\nCompleted with {len(failures)} failures:", file=sys.stderr)
        for fn, pid, vid, err in failures:
            print(f"  - {fn} ({pid}/{vid}): {err}", file=sys.stderr)
        return 1

    print("\nDone.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
