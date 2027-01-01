# Create Industry

Create Industry is a Packwiz modpack for Minecraft 1.21.1 on NeoForge 21.1.268. It combines Create mechanical automation, Create Aeronautics physics contraptions, NTM: Decentralized Edition nuclear progression, Applied Energistics 2 logistics, and Timeless and Classics Zero firearms.

## Disclaimer

Create Industry is a personal modpack built for my own use. Others are welcome to download, host, or modify it. Many scripts and documentation files in this repository, including this README, `CHANGELOG.md`, and KubeJS scripts, are AI generated. Keep that in mind before using or relying on files from this repository.

## Pack summary

| Property | Value |
| --- | --- |
| Minecraft version | `1.21.1` |
| Mod loader | NeoForge `21.1.268` |
| Java requirement | Java `21` |
| Current version | `0.4.13` |
| Tracked mods | `160` total, `147` shared, `11` client only, `2` server only |
| Packwiz manifest | `https://raw.githubusercontent.com/alexporter7/CreateIndustry/master/pack/pack.toml` |

## Core mods and systems

- **Mechanical engineering and vehicles.** Create 6.0.10 pairs with Create Aeronautics, Sable, Create Big Cannons, Create: Diesel Generators, Create: Power Loader, Steam 'n' Rails, Create Deep Seas, Create: Aeroworks, Create: Avionics, and Create Propulsion: Simulated.
- **Nuclear tech, computing, and logistics.** NTM: Decentralized Edition, NTM DE: Space, Split the Atom, Applied Energistics 2, Ender IO, and CC: Tweaked cover late game power, space travel, storage networks, and programmable automation.
- **Firearms and combat.** Timeless and Classics Zero ships with LesRaisins Tactical Equipments and the `TTI_Gunpack-v1.0.0.zip` gun pack in `pack/tacz`.
- **World generation and exploration.** Regions Unexplored, Tectonic, Ecliptic Seasons, Snow! Real Magic!, The Roads More Travelled, AdoraBuild: Structures, and YUNG's Better structure mods build terrain and structures.
- **Chunk claiming and mapping.** FTB Chunks and FTB Teams manage team claims, JourneyMap Integration embeds chunk claiming into JourneyMap, and Create Big Cannons FTB Claims Protection blocks cannon shell damage inside protected claims.
- **Rendering and server tools.** Clients run Sodium, Iris Shaders, Distant Horizons, Colorwheel, and Tooltip Thread Fixes. Servers run Chunky and spark alongside shared optimizations and lighting from Lithium, FerriteCore, ModernFix, ServerCore, and Contraption Lights.

## Custom scripts and balance changes

- `pack/kubejs/server_scripts/coal_fuel.js` adds the heated Create Mixing recipe `createindustry:mixing/coalcreosote`. That recipe converts `250` millibuckets of water and `2` `#minecraft:coals` into `250` millibuckets of `hbm:coalcreosote`.
- `pack/kubejs/data/createdieselgenerators/createdieselgenerators/fuel_type/coalcreosote.json` enables `#c:creosote` in Create: Diesel Generators at `0.075` burn rate, and `pack/config/createpropulsion-common.toml` registers `hbm:coalcreosote` and `hbm:coaloil` as thruster fuels.
- `pack/kubejs/server_scripts/unify_items.js` removes `13` duplicate or progression-bypassing recipes, unifies shared tags to NTM: Decentralized Edition outputs with Create, Applied Energistics 2, and Create Deco exceptions, and routes Split the Atom crushing inputs to NTM uranium and fluorite.
- `pack/kubejs/client_scripts/hide_unify_items.js` hides replaced duplicate items and disabled Split the Atom ores from Just Enough Items.
- `pack/config/sta-worldgen.toml` disables duplicate uranium, fluorite, and pegmatite ores from Split the Atom, and `pack/config/createdieselgenerators-server.toml` disables Create: Diesel Generators oil chunks.
- `pack/kubejs/data/regions_unexplored/worldgen/placed_feature/` overrides `8` Regions Unexplored placed features to remove the `lithostitched:in_structure` predicate that deadlocked Chunky pregeneration.
- `pack/config/hbm-gameplay.toml` disables falling sky meteors, and `pack/config/servercore/config.yml` enables entity activation ranges, dynamic performance scaling with a `40` millisecond tick target, and a `600` second autosave interval.

## Client installation

Create Industry syncs directly from GitHub through Packwiz in Prism Launcher:

1. Create a new Prism Launcher instance for Minecraft `1.21.1` with NeoForge `21.1.268` and Java `21`.
2. Download `packwiz-installer-bootstrap.jar` from the Packwiz Installer Bootstrap releases page and place it inside the instance's `minecraft` folder.
3. Open the instance settings, go to **Settings** then **Custom commands**, enable custom commands, and set **Pre-launch command** to the command below:

```text
"$INST_JAVA" -jar packwiz-installer-bootstrap.jar https://raw.githubusercontent.com/alexporter7/CreateIndustry/master/pack/pack.toml
```

4. Allocate `6` to `8` gigabytes of RAM in the instance Java settings and launch the instance. Packwiz downloads all client and shared mods, configs, KubeJS scripts, and gun packs before Minecraft starts.

## Server installation

Dedicated servers pull the server and shared mod set from the same manifest:

1. Install a Minecraft `1.21.1` server running NeoForge `21.1.268` on Java `21`.
2. Upload `packwiz-installer-bootstrap.jar` into the server root directory.
3. Run the Packwiz server sync before starting NeoForge:

```bash
java -jar packwiz-installer-bootstrap.jar -g -s server https://raw.githubusercontent.com/alexporter7/CreateIndustry/master/pack/pack.toml
```

4. Chain that command before your normal NeoForge startup command so the server pulls pack updates on restart.

## Repository layout

| Path | Contents |
| --- | --- |
| `pack/` | Packwiz manifest, `index.toml`, mod metadata under `pack/mods/`, configs under `pack/config/`, KubeJS scripts under `pack/kubejs/`, and TaCZ gun packs under `pack/tacz/` |
| `CHANGELOG.md` | Release history from version `0.0.1` through version `0.4.13` |
| `LICENSE` | CC0 1.0 Universal public domain dedication |
| `.gitattributes` | Disables Git line ending conversion under `pack/` so Packwiz SHA-256 hashes stay consistent across Windows and Linux |

## Updating the pack

Make mod and config edits inside `pack/`, update `version` in `pack/pack.toml`, and refresh the Packwiz index before pushing:

```powershell
cd pack
packwiz refresh
cd ..
git status
```

Wait up to `5` minutes after pushing to GitHub for `raw.githubusercontent.com` to serve the updated `pack.toml` and `index.toml` hashes.

## Changelog and license

See [CHANGELOG.md](CHANGELOG.md) for the full release history. This repository is dedicated to the public domain under [LICENSE](LICENSE), CC0 1.0 Universal. Individual mods retain their respective authors' licenses.
