# Changelog

All releases of Create Industry target Minecraft 1.21.1 on NeoForge 21.1.268. Releases through version 0.4.0 record changes between archives in `versions`, and releases from version 0.4.1 onward record changes from the Packwiz repository in `pack`.

## Version 0.4.13

Version 0.4.13 increases the Packwiz mod count from 159 to 160. This release adds Contraption Lights for moving dynamic lighting on Create contraptions and Sable sub-levels, and updates 3 mods. Version 0.4.12 was skipped in Git history.

### Added mods

Version 0.4.13 adds 1 Modrinth mod on both client and server.

| Mod | Version | Side | Source |
| --- | --- | --- | --- |
| Contraption Lights | 1.6.3 | Both | Modrinth |

### Updated mods

Version 0.4.13 updates 3 mods on both client and server.

| Mod | Previous version | New version | Side | Source |
| --- | --- | --- | --- | --- |
| Create: Split the Atom | 0.7.1 | 0.8.0 | Both | CurseForge |
| Drive-By-Wire with Sable | 0.2.9 | 0.3.0 | Both | Modrinth |
| JourneyMap | 6.0.11 | 6.0.12 | Both | Modrinth |

## Version 0.4.11

Version 0.4.11 decreases the Packwiz mod count from 160 to 159. This release removes Carry On so Shift and right-click menus on Create: Aeroworks consoles and other modded blocks are not intercepted.

### Removed mods

Version 0.4.11 removes 1 Modrinth mod from both client and server.

| Mod | Version | Side | Source |
| --- | --- | --- | --- |
| Carry On | 2.2.8 | Both | Modrinth |

## Version 0.4.10

Version 0.4.10 keeps the Packwiz mod count at 160. This release replaces Serene Seasons with Ecliptic Seasons.

### Added mods

Version 0.4.10 adds 1 Modrinth mod on both client and server.

| Mod | Version | Side | Source |
| --- | --- | --- | --- |
| Ecliptic Seasons | 0.15.6.2 | Both | Modrinth |

### Removed mods

Version 0.4.10 removes 1 Modrinth mod from both client and server.

| Mod | Version | Side | Source |
| --- | --- | --- | --- |
| Serene Seasons | 10.1.0.9 | Both | Modrinth |

## Version 0.4.9

Version 0.4.9 increases the Packwiz mod count from 155 to 160. This release adds FTB Chunks for team chunk claiming, JourneyMap Integration for in-map claiming, and Create Big Cannons claim protection.

### Added mods

Version 0.4.9 adds 5 mods. It pulls 3 from CurseForge and 2 from Modrinth.

| Mod | Version | Side | Source |
| --- | --- | --- | --- |
| Create Big Cannons FTB Claims Protection | 1.1.0 | Both | Modrinth |
| FTB Chunks | 2101.1.25 | Both | CurseForge |
| FTB Library | 2101.1.41 | Both | CurseForge |
| FTB Teams | 2101.1.12 | Both | CurseForge |
| JourneyMap Integration | 1.21.1-1.9.1 | Client | Modrinth |

## Version 0.4.8

Version 0.4.8 keeps the Packwiz mod count at 155. This release replaces Nemo's Inventory Sorting with Inventory Tweaks: ReFoxed.

### Added mods

Version 0.4.8 adds 1 Modrinth mod on both client and server.

| Mod | Version | Side | Source |
| --- | --- | --- | --- |
| Inventory Tweaks: ReFoxed | 1.21.1-1.4.0 | Both | Modrinth |

### Removed mods

Version 0.4.8 removes 1 client side Modrinth mod.

| Mod | Version | Side | Source |
| --- | --- | --- | --- |
| Nemo's Inventory Sorting | 1.21.1-1.8.2.1 | Client | Modrinth |

## Version 0.4.7

Version 0.4.7 keeps the Packwiz mod count at 155. This release disables falling sky meteors in NTM: Decentralized Edition.

### Configuration changes

- Version 0.4.7 sets `enable_strikes`, `enable_showers`, and `enable_special` to `false` under `[meteors]` in `pack/config/hbm-gameplay.toml`.

## Version 0.4.6

Version 0.4.6 keeps the Packwiz mod count at 155. This release tunes ServerCore to reduce entity tick load and space out world autosaves.

### Configuration changes

- Version 0.4.6 enables `activation-range.enabled` and `activation-range.use-vertical-range` in `pack/config/servercore/config.yml` so distant mobs tick less often.
- Version 0.4.6 enables `dynamic.enabled` and sets `dynamic.target-mspt` to `40` in `pack/config/servercore/config.yml`.
- Version 0.4.6 raises `features.autosave-interval-seconds` from `300` to `600` in `pack/config/servercore/config.yml`.

## Version 0.4.5

Version 0.4.5 increases the Packwiz mod count from 152 to 155. This release adds quality of life mods for fast leaf decay and right click crop harvesting.

### Added mods

Version 0.4.5 adds 3 Modrinth mods on both client and server.

| Mod | Version | Side | Source |
| --- | --- | --- | --- |
| JamLib | 1.3.6+1.21.1 | Both | Modrinth |
| Leaves Be Gone | v21.1.1-1.21.1-NeoForge | Both | Modrinth |
| RightClickHarvest | 4.7.2-1.21.1 | Both | Modrinth |

## Version 0.4.4

Version 0.4.4 keeps the Packwiz mod count at 152. This release fixes a chunk generation deadlock during Chunky pregeneration and server shutdown.

### World generation fixes

- Version 0.4.4 adds 8 KubeJS datapack overrides under `pack/kubejs/data/regions_unexplored/worldgen/placed_feature` that remove the `lithostitched:in_structure` block predicate filter from `patch/ash_vents_inferno.json`, `patch/cave_bioshrooms.json`, `patch/dropleaf.json`, `patch/prismarite_cluster.json`, `patch/redstone_bud.json`, `patch/redstone_bulb.json`, `special/lava_fall.json`, and `special/overworld_lava_delta.json`.
- Removing that filter eliminates blocking `ServerChunkCache.getChunk()` calls inside `Worker-Main` chunk generation threads, which stops Chunky stalls and `Saving worlds` shutdown hangs.

## Version 0.4.3

Version 0.4.3 increases the Packwiz mod count from 151 to 152. This release fixes an intermittent client startup crash during NeoForge parallel mod loading.

### Added mods

Version 0.4.3 adds 1 client side CurseForge mod.

| Mod | Version | Side | Source |
| --- | --- | --- | --- |
| Tooltip Thread Fixes | 1.21.1-1.0.6 | Client | CurseForge |

### Client fixes

- Version 0.4.3 adds Tooltip Thread Fixes to stop the `Duplicate client extensions registration for Block{create:belt}` startup crash and Create Simulated tooltip threading crashes.

## Version 0.4.2

Version 0.4.2 increases the Packwiz mod count from 150 to 151. This release adds server profiling tools.

### Added mods

Version 0.4.2 adds 1 server side Modrinth mod.

| Mod | Version | Side | Source |
| --- | --- | --- | --- |
| spark | 1.10.124-neoforge | Server | Modrinth |

## Version 0.4.1

Version 0.4.1 keeps the Packwiz mod count at 150 after the migration from Modrinth archives to Packwiz. This release fixes the coal creosote mixing recipe and removes an incompatible 1.20.1 gun pack.

### Scripts and gun packs

- Version 0.4.1 rewrites `pack/kubejs/server_scripts/coal_fuel.js` to use `event.custom` with the native Create 6.0.10 JSON schema so `#minecraft:coals` parses as item tags instead of fluid tags.
- Version 0.4.1 removes `pack/tacz/Create-Armorer-v1.2.0.2-for120.zip` to clear Timeless and Classics Zero workbench JSON errors on 1.21.1.

## Version 0.4.0

Version 0.4.0 moves the pack from 148 enabled mods and 18 disabled mods to 147 enabled mods and 20 disabled mods. This release adds Sable Schematics, disables Create: New Age and Create: The Factory Must Grow, adds early coal creosote fuel support, and introduces item unification scripts and ore deposit cleanup.

### Added mods

Version 0.4.0 bundles 1 new enabled mod in `overrides/mods`.

| Mod | Version | Location |
| --- | --- | --- |
| Sable Schematics | 0.2.44-direct-dbs-hook | Bundled override |

### Disabled mods

Version 0.4.0 disables 2 Modrinth mods that version 0.3.0 enabled.

| Mod | Version |
| --- | --- |
| Create: New Age | 1.2.0+mc1.21.1 |
| Create: The Factory Must Grow | 1.2.0 |

### Scripts, fuels, and configuration

- Version 0.4.0 adds `overrides/kubejs/server_scripts/coal_fuel.js` with the heated Create Mixing recipe `createindustry:mixing/coalcreosote`, which turns `250` millibuckets of water and `2` `#minecraft:coals` into `250` millibuckets of `hbm:coalcreosote`.
- Version 0.4.0 adds `overrides/kubejs/data/createdieselgenerators/createdieselgenerators/fuel_type/coalcreosote.json` so Create: Diesel Generators burns `#c:creosote` at `0.075` burn rate.
- Version 0.4.0 sets `additionalThrusterFuelLines` to `"hbm:coalcreosote=65,140;hbm:coaloil=80,120"` in `overrides/config/createpropulsion-common.toml`.
- Version 0.4.0 adds `overrides/kubejs/server_scripts/unify_items.js` to remove 13 progression-bypassing and duplicate recipes, unify shared tags and outputs to NTM: Decentralized Edition defaults with Create, Applied Energistics 2, and Create Deco exceptions, and bridge Split the Atom crushing inputs to NTM uranium and fluorite.
- Version 0.4.0 adds `overrides/kubejs/client_scripts/hide_unify_items.js` to hide replaced duplicate items and disabled Split the Atom ores from Just Enough Items.
- Version 0.4.0 sets `uranium`, `fluorite`, and `pegmatite` to `false` in `overrides/config/sta-worldgen.toml` and keeps `zirconium` set to `true`.
- Version 0.4.0 sets `"Disable normal oil chunks"` and `"Disable high oil chunks"` to `true` in `overrides/config/createdieselgenerators-server.toml`.
- Version 0.4.0 raises `maxSchematicPacketSize` from `1024` to `32767` in `overrides/config/create-server.toml`.

## Version 0.3.0

Version 0.3.0 increases the pack from 128 enabled mods and 12 disabled mods to 148 enabled mods and 18 disabled mods. This release expands Create Aeronautics with aviation, naval, vehicle, and control addons. It restores Sodium to version 0.8.15 and lowers default client view distances.

### Added mods

Version 0.3.0 adds 20 enabled Modrinth mods.

| Mod | Version |
| --- | --- |
| Aeronautics Camera Sync | 1.4.0 |
| Cable Facades | 2.1.4 |
| Create Aeronautics: Covers | 1.0.1 |
| Create Deep Seas | 3.4.8 |
| Create: Aeroworks | 1.5.0+mc1.21.1 |
| Create: Avionics | 0.8.3 |
| Create: Coasters Simulated | 0.1.6 |
| Create: Flight Control | 0.9.1 |
| Create: Loconautics | 0.1.5BETA |
| Create: Rolling Tones | 0.2.2 |
| Create: Structures Arise | 176.49.49 |
| Create: Tow & Haul | 1.1.1 |
| Create: Tracks | 1.0.1 |
| Dashpanels | 2.1+neoforge1.21.1 |
| Drive-By-Wire with Sable | 0.2.9 |
| Drive-By-Wire Typewriter | 1.2.0 |
| Hot's Aerostuff | 1.1.7 |
| SnAssets Library General | 1.0.2 |
| SnAssets Library Particles | 1.0.1 |
| VS Sable Hose Connectors | 0.2.3 |

### Added disabled mods

Version 0.3.0 adds 6 disabled mods. It pulls 5 from Modrinth and bundles 1 in `overrides/mods`.

| Mod | Version | Location |
| --- | --- | --- |
| Create Aeronautics: Toolgun | 0.4.0 | Modrinth |
| Create: Aviate | 0.1.0-beta | Bundled override |
| Iris & Oculus Flywheel Compat | 1.21.1+2.4.0-release | Modrinth |
| Vista | 1.21.1-7.1.5 | Modrinth |
| Vista All The Cassettes | 1.2.0+neoforge.mc1.21.1 | Modrinth |
| Vista Aeronautics Fix | 1.0.0 | Modrinth |

### Updated mods

Version 0.3.0 updates 19 enabled mods and 1 disabled mod.

| Mod | Previous version | New version | Status |
| --- | --- | --- | --- |
| Applied Energistics 2 Wireless Terminals | 19.6.0 | 19.6.1 | Enabled |
| Carry On | 2.2.6 | 2.2.8 | Enabled |
| CC: Tweaked | 1.122.0 | 1.123.0 | Enabled |
| Cloth Config API | 15.0.140+neoforge | 15.0.166+neoforge | Enabled |
| Create Aeronautics: Gadgets & Gizmos | 2.2.1 | 2.2.4 | Enabled |
| Create Deco | 2.1.3 | 2.2.0 | Enabled |
| Create: Deployer API | 1.1.0 | 1.4.0 | Enabled |
| Create: Extra Gauges | 2.2.0 | 2.5.0 | Enabled |
| Distant Horizons | 3.4.1-1.21.1 | 3.5.0-1.21.1 | Enabled |
| Ender IO | 8.2.14-beta | 8.2.15-beta | Enabled |
| MezzConfig | 0.7.3 | 0.7.6 | Enabled |
| ModernFix | 5.28.0+mc1.21.1 | 5.29.1+mc1.21.1 | Enabled |
| Moonlight Lib | 1.21.1-3.9.5 | 1.21.1-3.9.9 | Enabled |
| Sable | 2.0.6+mc1.21.1 | 2.0.7+mc1.21.1 | Enabled |
| Snow! Real Magic! | 12.2.8+neoforge | 12.2.11+neoforge | Enabled |
| Sodium | mc1.21.1-0.8.13-neoforge | mc1.21.1-0.8.15-neoforge | Enabled |
| Sophisticated Core | 1.21.1-1.5.49.2524 | 1.21.1-1.5.53.2551 | Enabled |
| Sophisticated Storage | 1.21.1-1.6.28.2278 | 1.21.1-1.6.32.2295 | Enabled |
| Supplementaries | 1.21.1-4.1.6 | 1.21.1-4.1.9 | Enabled |
| Veil | 4.5.2 | 4.6.1 | Disabled |

### Configuration and client changes

- Version 0.3.0 lowers `renderDistance` from 14 to 10 in `overrides/options.txt`.
- Version 0.3.0 lowers `simulationDistance` from 12 to 10 in `overrides/options.txt`.
- Version 0.3.0 unbinds the Iris shader reload key and the vanilla hotbar save and load keys in `overrides/options.txt`.
- Version 0.3.0 enables `show_all_mods_configs` in `overrides/config/moonlight-client.toml`.
- Version 0.3.0 adds 67 configuration files for the new mods in `overrides/config`.
- Version 0.3.0 adds CC: Tweaked ship, thruster, and link integration settings to `overrides/config/createpropulsion-common.toml`.
- Version 0.3.0 adds camera feed render distance, Ship Control Module cruise clearance, Ship Control Module logistics toggles, and Ender Link energy cost settings across `overrides/config/createthrusters-client.toml`, `overrides/config/createthrusters-common.toml`, and `overrides/config/createthrusters-server.toml`.
- Version 0.3.0 regenerates default schemas and registries in `DistantHorizons.toml`, `modernfix-mixins.properties`, `sophisticatedcore-common.toml`, `supplementaries-common.toml`, `sound_rates.properties`, and the Just Enough Items sort order files.

## Version 0.2.1

Version 0.2.1 is a hotfix on top of version 0.2.0. It changes 2 mods and leaves all configuration and override files unchanged. The pack moves from 129 enabled mods and 11 disabled mods to 128 enabled mods and 12 disabled mods.

### Disabled mods

- Version 0.2.1 disables ScalableLux `0.1.0.1+neoforge.1cb1e91`.

### Downgraded mods

- Version 0.2.1 downgrades Sodium from `mc1.21.1-0.8.15-neoforge` to `mc1.21.1-0.8.13-neoforge`.

## Version 0.2.0

Version 0.2.0 increases the pack from 105 enabled mods and 5 disabled mods to 129 enabled mods and 11 disabled mods. This release adds Applied Energistics 2, Ender IO, CC: Tweaked, Timeless and Classics Zero with gun packs, NTM: Decentralized Edition, NTM DE: Space, Split the Atom, and Enhanced Celestials 2.

### Added mods

Version 0.2.0 adds 27 enabled mods. It pulls 23 from Modrinth and bundles 4 in `overrides/mods`.

| Mod | Version | Location |
| --- | --- | --- |
| AdoraBuild: Structures | 2.11.0 | Modrinth |
| Advanced Peripherals | 1.21.1-0.7.62b | Modrinth |
| Applied Energistics 2 | 19.2.20 | Modrinth |
| Applied Energistics 2 Wireless Terminals | 19.6.0 | Modrinth |
| CC: Tweaked | 1.122.0 | Modrinth |
| Colorwheel | 1.3.3+mc1.21.1 | Modrinth |
| Create: Applied Kinetics | 1.5.6-1.21.1 | Modrinth |
| Curios API | 9.6.1+1.21.1 | Modrinth |
| Data Anchor | 2.0.0.18-neoforge | Modrinth |
| Ender IO | 8.2.14-beta | Modrinth |
| Enhanced Celestials 2: Core | 2.0.3.4-neoforge | Modrinth |
| Enhanced Celestials 2: Default Lunar Events | 2.0.1.4-neoforge | Modrinth |
| Enhanced Celestials 2: Shader Support | 2.0.0.4-neoforge | Modrinth |
| GuideME | 21.1.22 | Modrinth |
| LesRaisins Tactical Equipments | 0.4.4 | Modrinth |
| MezzConfigGUI | mc1.21.1-0.7.1 | Modrinth |
| Naturalist | 2.0.7+1.21.1-neoforge | Modrinth |
| NTM DE: Space | 0.1.0-beta.6-hotfix | Bundled override |
| NTM: Decentralized Edition | 1.0.0-beta.16 | Bundled override |
| Nyf's Spiders | 3.0.2 | Modrinth |
| Puzzles Lib | 21.1.66 | Modrinth |
| Ruminate | 0.7.1 | Bundled override |
| ScalableLux | 0.1.0.1+neoforge.1cb1e91 | Modrinth |
| Sound Physics Remastered | neoforge-1.21.1-1.5.5 | Modrinth |
| Split the Atom | 0.7.0 | Bundled override |
| Timeless and Classics Zero | 1.2.0-hotfix2 | Modrinth |
| Ytones | 21.1.1-1.21.1-NeoForge | Modrinth |

### Added disabled mods

Version 0.2.0 adds 3 disabled mods. It pulls 1 from Modrinth and bundles 2 in `overrides/mods`.

| Mod | Version | Location |
| --- | --- | --- |
| Golem Core | 1.0.7 | Bundled override |
| NTM Continuum | 1.0.7 | Bundled override |
| Veil | 4.5.2 | Modrinth |

### Enabled mods

- Version 0.2.0 enables CorgiLib `1.21.1-5.0.0.10-NeoForge`. Version 0.0.1 shipped this mod disabled.

### Disabled mods

Version 0.2.0 disables 4 mods that version 0.0.1 enabled.

| Mod | Previous version | Archived version |
| --- | --- | --- |
| Create: Bits 'n' Bobs | 2.3.5 | 2.3.5 |
| CreateBetterFps | 1.1.5 | 1.1.6 |
| Terralith | 2.6.2 | 2.6.2 |
| YUNG's Better Caves | 1.21.1-NeoForge-3.1.6 | 1.21.1-NeoForge-3.1.7 |

### Updated mods

Version 0.2.0 updates 18 enabled mods.

| Mod | Previous version | New version |
| --- | --- | --- |
| Controlling | 19.0.5 | 19.0.7 |
| Create Aeronautics: Gadgets & Gizmos | 2.0.4 | 2.2.1 |
| Create Propulsion: Simulated | 2.0 | 2.1 |
| Create Stuff 'N Additions | 2.1.4.b | 2.1.5.a |
| Create: Deployer API | 1.0.1 | 1.1.0 |
| Distant Horizons | 3.3.3-1.21.1 | 3.4.1-1.21.1 |
| FancyMenu | 3.11.0-1.21.1-neoforge | 3.11.2-1.21.1-neoforge |
| Geckolib | 4.9.5 | 4.9.6 |
| JourneyMap | 1.21.1-6.0.10+neoforge | 1.21.1-6.0.11+neoforge |
| Just Enough Items | 19.64.0.455 | 19.76.1.484 |
| Kiwi | 15.8.7+neoforge | 15.8.9+neoforge |
| MezzConfig | 0.7.1 | 0.7.3 |
| Moonlight Lib | 1.21.1-3.8.5 | 1.21.1-3.9.5 |
| Sodium | mc1.21.1-0.8.13-neoforge | mc1.21.1-0.8.15-neoforge |
| Sophisticated Backpacks | 1.21.1-3.26.23.2263 | 1.21.1-3.26.27.2292 |
| Sophisticated Core | 1.21.1-1.5.43.2504 | 1.21.1-1.5.49.2524 |
| Sophisticated Storage | 1.21.1-1.6.22.2244 | 1.21.1-1.6.28.2278 |
| Supplementaries | 1.21.1-4.1.4 | 1.21.1-4.1.6 |

### Gun packs, scripts, and configuration

- Version 0.2.0 adds 3 Timeless and Classics Zero gun packs in `overrides/tacz`: `Create-Armorer-v1.2.0.2-for120.zip`, `TTI_Gunpack-v1.0.0.zip`, and `tacz_default_gun`.
- Version 0.2.0 adds a default `overrides/options.txt` file.
- Version 0.2.0 adds the default KubeJS folder layout in `overrides/kubejs` with example scripts.
- Version 0.2.0 adds 111 configuration files in `overrides/config` for the new mods.
- Version 0.2.0 updates `overrides/config/DistantHorizons.toml` from schema version 5 to 6. That update turns on high detail block models and sets grass side rendering to `GRASS_TOP_BLOCK`.
- Version 0.2.0 updates `overrides/config/createthrusters-client.toml`, `overrides/config/createthrusters-common.toml`, and `overrides/config/createthrusters-server.toml` for Create Aeronautics: Gadgets & Gizmos 2.2.1. Those files add Ship Control Module autopilot tuning, compute module rules, and new contraption items.
- Version 0.2.0 sets `runtime` to `CC_TWEAKED_AUTO` in `overrides/config/gadgetsngizmos-lua-common.toml`.
- Version 0.2.0 updates Jade plugin registrations, Just Enough Items sort orders, and Sophisticated Core item entries for the added mods.

## Version 0.0.1

Version 0.0.1 is the initial baseline release of Create Industry. It ships 105 enabled Modrinth mods, 5 disabled Modrinth mods, and 147 configuration files in `overrides/config`.

### Base composition

- Version 0.0.1 starts with Create 6.0.10, Create Aeronautics 1.3.3, Create: The Factory Must Grow 1.2.0, Create Big Cannons 5.11.7, Create Propulsion: Simulated 2.0, Create: New Age 1.2.0, Create: Diesel Generators 1.3.16, and Steam 'n' Rails Neoforge 0.2.1.
- Version 0.0.1 includes Sophisticated Backpacks, Sophisticated Storage, Just Enough Items, JourneyMap, Jade, KubeJS, FancyMenu, Exposure, Supplementaries, Carry On, Comforts, and Corpse.
- Version 0.0.1 includes Regions Unexplored, Tectonic, Terralith, Serene Seasons, Snow! Real Magic!, The Roads More Travelled, and the YUNG's Better structure mods for world generation.
- Version 0.0.1 includes Sodium, Iris Shaders, Distant Horizons, Lithium, FerriteCore, ModernFix, and ServerCore for rendering and performance.
- Version 0.0.1 ships 5 disabled mods in the archive: Chunky, CorgiLib, Oh The Biomes We've Gone, Oh The Trees You'll Grow, and TerraBlender.
