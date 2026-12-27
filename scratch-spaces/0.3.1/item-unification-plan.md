# Version 0.3.1 item unification plan

NTM: Decentralized Edition owns the main progression tree, and Create plus its addons handle infrastructure and transportation. Create Crafts & Additions stays in the pack. This plan covers item unification only and leaves fluids for a later pass.

## Recipes to remove

Remove these 13 recipes because they bypass NTM progression or duplicate another crafting or pressing recipe:

- `createbigcannons:mixing/alloy_steel` turns `2` iron ingots and `1` coal into `2` `createbigcannons:steel_ingot` in a heated Create Mechanical Mixer.
- `sta:mixing/steel_ingot` turns `1` iron ingot and `1` coal into `1` `sta:steel_ingot` in a superheated Create Mechanical Mixer.
- `sta:haunting/zirconium_ingot` haunts `1` `#c:ingots/zinc` into `1` `sta:zirconium_ingot`.
- `createaddition:pressing/zinc_ingot` duplicates `createdeco:pressing/zinc_sheet`.
- `createcasing:pressing/zinc` duplicates `createdeco:pressing/zinc_sheet`.
- `createcasing:pressing/andesite_alloy` duplicates `createdeco:pressing/andesite_sheet`.
- `createcasing:pressing/industrial_iron` duplicates `createdeco:pressing/industrial_iron_sheet`.
- `createbigcannons:steel_block` duplicates NTM's `hbm:block_steel` crafting recipe.
- `createbigcannons:steel_ingot_from_block` duplicates NTM's `hbm:ingot_steel_from_block` crafting recipe.
- `sta:raw_uranium` duplicates NTM's raw uranium unpacking recipe.
- `sta:raw_uranium_block` duplicates NTM's raw uranium storage block recipe.
- `sta:raw_fluorite` duplicates NTM's fluorite unpacking recipe.
- `sta:raw_fluorite_block` duplicates NTM's fluorite storage block recipe.

## Infrastructure recipes to keep and redirect

Keep these Create recipes so infrastructure machines produce canonical HBM items:

- Redirect `create:pressing/iron_ingot` from `create:iron_sheet` to `hbm:plate_iron`.
- Redirect `create:pressing/copper_ingot` from `create:copper_sheet` to `hbm:plate_copper`.
- Redirect `create:pressing/gold_ingot` from `create:golden_sheet` to `hbm:plate_gold`.
- Redirect `sta:pressing/steel_sheet` from `sta:steel_sheet` to `hbm:plate_steel`.
- Redirect `createaddition:crushing/diamond` from `createaddition:diamond_grit` to `hbm:powder_diamond`.
- Redirect `createbigcannons:compacting/forge_steel_ingot` and `createbigcannons:steel_ingot_from_nuggets` from `createbigcannons:steel_ingot` to `hbm:ingot_steel`.
- Redirect `createbigcannons:compacting/forge_steel_block` from `createbigcannons:steel_block` to `hbm:block_steel`.
- Keep `createbigcannons:steel_scrap` as the single steel nugget because NTM: Decentralized Edition has no steel nugget.
- Redirect `sta:compacting/raw_uranium` from `sta:raw_uranium` to `hbm:raw_uranium`.
- Redirect `sta:mixing/raw_fluorite` from `sta:raw_fluorite` to `hbm:fluorite`.
- Redirect `sta:smelting/zirconium_ingot`, `sta:smelting/zirconium_ingot_from_raw_zirconium`, `sta:blasting/zirconium_ingot`, and `sta:blasting/zirconium_ingot_from_raw_zirconium` from `sta:zirconium_ingot` to `hbm:ingot_zirconium`.

## Canonical item ownership

Default shared items to NTM: Decentralized Edition and keep 4 targeted exceptions where NTM core has no Overworld equivalent:

| Material | Canonical item | Replaced items |
| --- | --- | --- |
| Steel ingot and block | `hbm:ingot_steel`, `hbm:block_steel` | `createbigcannons:steel_ingot`, `createbigcannons:steel_block`, `sta:steel_ingot` |
| Steel plate | `hbm:plate_steel` | `sta:steel_sheet` |
| Iron, copper, and gold plates | `hbm:plate_iron`, `hbm:plate_copper`, `hbm:plate_gold` | `create:iron_sheet`, `create:copper_sheet`, `create:golden_sheet` |
| Copper nugget | `hbm:nugget_copper` | `create:copper_nugget` |
| Diamond dust | `hbm:powder_diamond` | `createaddition:diamond_grit` |
| Raw uranium and fluorite | `hbm:raw_uranium`, `hbm:fluorite` | `sta:raw_uranium`, `sta:raw_fluorite` |
| Zirconium ingot | `hbm:ingot_zirconium` | `sta:zirconium_ingot` |
| Mineral dusts if Ender IO stays | `hbm:powder_coal`, `hbm:powder_copper`, `hbm:powder_gold`, `hbm:powder_iron`, `hbm:powder_lapis`, `hbm:powder_quartz` | `enderio:powdered_*` |
| Zinc ingot and nugget exception | `create:zinc_ingot`, `create:zinc_nugget` | `hbmspace:ingot_zinc`, `hbmspace:nugget_zinc` |
| Powdered obsidian exception if Ender IO stays | `create:powdered_obsidian` | `enderio:powdered_obsidian` |
| Ender dust exception if Ender IO stays | `ae2:ender_dust` | `enderio:powdered_ender_pearl` |
| Create alloy sheets exception | `createdeco:zinc_sheet`, `createdeco:andesite_sheet`, `createdeco:industrial_iron_sheet` | `createaddition:zinc_sheet`, `createcasing:zinc_sheet`, `createcasing:andesite_sheet`, `createcasing:industrial_iron_sheet` |

## Execution checklist

1. Edit `config/sta-worldgen.toml` to set `uranium = false`, `fluorite = false`, and `pegmatite = false`. Set `zirconium` based on the open decision below.
2. Create `kubejs/server_scripts/unify_items.js` with `ServerEvents.tags` to add `hbm:fluorite` to `c:raw_materials/fluorite` and `c:gems/fluorite`, and verify all canonical items sit in their matching `#c:` tags.
3. Add `ServerEvents.recipes` rules in `kubejs/server_scripts/unify_items.js` to remove the 13 listed recipes.
4. Replace hardcoded Split the Atom inputs in `sta:crushing/raw_uranium` from `sta:raw_uranium` to `#c:raw_materials/uranium`, and in `sta:crushing/raw_fluorite` from `sta:raw_fluorite` to `hbm:fluorite`.
5. Replace hardcoded `create:iron_sheet`, `create:copper_sheet`, and `create:golden_sheet` recipe inputs with `#c:plates/iron`, `#c:plates/copper`, and `#c:plates/gold`, and replace `enderio:powdered_*` inputs with `#c:dusts/*` if Ender IO stays installed.
6. Apply `event.replaceOutput` in `kubejs/server_scripts/unify_items.js` for every replaced item in the canonical ownership table above, including `hbmspace:ingot_zinc` and `hbmspace:nugget_zinc` to `create:zinc_ingot` and `create:zinc_nugget`.
7. Create `kubejs/client_scripts/hide_unify_items.js` using `RecipeViewerEvents.removeEntries` to hide every replaced item from Just Enough Items.
8. Run `/reload` and `/kubejs errors server` in a local test world and test steel, plate pressing, Split the Atom crushing, and Create Crafts & Additions recipes.

## Open decisions before applying

- Confirm whether Ender IO stays in the pack or gets removed.
- Confirm whether `zirconium` in `config/sta-worldgen.toml` stays `true` for earlier Split the Atom reactors or changes to `false` to require NTM's `hbm:ore_depth_zirconium`.
- Confirm whether `hbm:nugget_copper` or `create:copper_nugget` should be canonical for copper nuggets.
