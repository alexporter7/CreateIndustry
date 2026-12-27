// Hide replaced duplicate items from Just Enough Items

RecipeViewerEvents.removeEntries('item', event => {
  event.remove([
    'createbigcannons:steel_ingot',
    'createbigcannons:steel_block',
    'sta:steel_ingot',
    'sta:steel_sheet',
    'create:iron_sheet',
    'create:copper_sheet',
    'create:golden_sheet',
    'create:copper_nugget',
    'createaddition:diamond_grit',
    'sta:uranium_ore',
    'sta:deepslate_uranium_ore',
    'sta:uranium_bearing_pegmatite',
    'sta:fluorite_ore',
    'sta:raw_uranium',
    'sta:raw_uranium_block',
    'sta:raw_fluorite',
    'sta:raw_fluorite_block',
    'sta:zirconium_ingot',
    'hbmspace:ingot_zinc',
    'hbmspace:nugget_zinc',
    'createaddition:zinc_sheet',
    'createcasing:zinc_sheet',
    'createcasing:andesite_sheet',
    'createcasing:industrial_iron_sheet'
  ])

  if (Platform.isLoaded('enderio')) {
    event.remove([
      'enderio:powdered_coal',
      'enderio:powdered_copper',
      'enderio:powdered_gold',
      'enderio:powdered_iron',
      'enderio:powdered_lapis_lazuli',
      'enderio:powdered_quartz',
      'enderio:powdered_obsidian',
      'enderio:powdered_ender_pearl'
    ])
  }
})
