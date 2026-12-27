// Item unification for Create Industry 0.3.1
// Canonical default: NTM: Decentralized Edition (hbm), with exceptions for Create zinc/obsidian,
// Applied Energistics 2 ender dust, and Create Deco alloy sheets.

ServerEvents.tags('item', event => {
  event.add('c:raw_materials/fluorite', 'hbm:fluorite')
  event.add('c:gems/fluorite', 'hbm:fluorite')
  event.add('c:ingots/steel', 'hbm:ingot_steel')
  event.add('c:plates/steel', 'hbm:plate_steel')
  event.add('c:plates/iron', 'hbm:plate_iron')
  event.add('c:plates/copper', 'hbm:plate_copper')
  event.add('c:plates/gold', 'hbm:plate_gold')
  event.add('c:nuggets/copper', 'hbm:nugget_copper')
  event.add('c:dusts/diamond', 'hbm:powder_diamond')
  event.add('c:raw_materials/uranium', 'hbm:raw_uranium')
  event.add('c:ingots/zirconium', 'hbm:ingot_zirconium')
  event.add('c:ingots/zinc', 'create:zinc_ingot')
  event.add('c:nuggets/zinc', 'create:zinc_nugget')
  event.add('c:plates/zinc', 'createdeco:zinc_sheet')
  event.add('c:plates/andesite_alloy', 'createdeco:andesite_sheet')
  event.add('c:plates/industrial_iron', 'createdeco:industrial_iron_sheet')
})

ServerEvents.recipes(event => {
  // 1. Remove progression bypasses and duplicate crafting/pressing recipes
  const removedRecipeIds = [
    'createbigcannons:mixing/alloy_steel',
    'sta:mixing/steel_ingot',
    'sta:haunting/zirconium_ingot',
    'createaddition:pressing/zinc_ingot',
    'createcasing:pressing/zinc',
    'createcasing:pressing/andesite_alloy',
    'createcasing:pressing/industrial_iron',
    'createbigcannons:steel_block',
    'createbigcannons:steel_ingot_from_block',
    'sta:raw_uranium',
    'sta:raw_uranium_block',
    'sta:raw_fluorite',
    'sta:raw_fluorite_block'
  ]

  for (const id of removedRecipeIds) {
    event.remove({ id: id })
  }

  // 2. Bridge Split the Atom crushing inputs to NTM raw uranium and fluorite
  event.replaceInput({ id: 'sta:crushing/raw_uranium' }, 'sta:raw_uranium', '#c:raw_materials/uranium')
  event.replaceInput({ id: 'sta:crushing/raw_fluorite' }, 'sta:raw_fluorite', 'hbm:fluorite')

  // 3. Replace hardcoded duplicate item inputs with shared tags
  const inputTagReplacements = [
    ['create:iron_sheet', '#c:plates/iron'],
    ['create:copper_sheet', '#c:plates/copper'],
    ['create:golden_sheet', '#c:plates/gold'],
    ['create:copper_nugget', '#c:nuggets/copper'],
    ['createbigcannons:steel_ingot', '#c:ingots/steel'],
    ['sta:steel_ingot', '#c:ingots/steel'],
    ['sta:steel_sheet', '#c:plates/steel'],
    ['sta:zirconium_ingot', '#c:ingots/zirconium'],
    ['createaddition:diamond_grit', '#c:dusts/diamond'],
    ['createaddition:zinc_sheet', '#c:plates/zinc'],
    ['createcasing:zinc_sheet', '#c:plates/zinc'],
    ['createcasing:andesite_sheet', '#c:plates/andesite_alloy'],
    ['createcasing:industrial_iron_sheet', '#c:plates/industrial_iron'],
    ['hbmspace:ingot_zinc', '#c:ingots/zinc'],
    ['hbmspace:nugget_zinc', '#c:nuggets/zinc']
  ]

  for (const [oldItem, tag] of inputTagReplacements) {
    event.replaceInput({}, oldItem, tag)
  }

  // 4. Redirect recipe outputs to canonical items
  const outputReplacements = [
    ['createbigcannons:steel_ingot', 'hbm:ingot_steel'],
    ['createbigcannons:steel_block', 'hbm:block_steel'],
    ['sta:steel_ingot', 'hbm:ingot_steel'],
    ['sta:steel_sheet', 'hbm:plate_steel'],
    ['create:iron_sheet', 'hbm:plate_iron'],
    ['create:copper_sheet', 'hbm:plate_copper'],
    ['create:golden_sheet', 'hbm:plate_gold'],
    ['create:copper_nugget', 'hbm:nugget_copper'],
    ['createaddition:diamond_grit', 'hbm:powder_diamond'],
    ['sta:raw_uranium', 'hbm:raw_uranium'],
    ['sta:raw_fluorite', 'hbm:fluorite'],
    ['sta:zirconium_ingot', 'hbm:ingot_zirconium'],
    ['hbmspace:ingot_zinc', 'create:zinc_ingot'],
    ['hbmspace:nugget_zinc', 'create:zinc_nugget'],
    ['createaddition:zinc_sheet', 'createdeco:zinc_sheet'],
    ['createcasing:zinc_sheet', 'createdeco:zinc_sheet'],
    ['createcasing:andesite_sheet', 'createdeco:andesite_sheet'],
    ['createcasing:industrial_iron_sheet', 'createdeco:industrial_iron_sheet']
  ]

  for (const [oldItem, newItem] of outputReplacements) {
    event.replaceOutput({}, oldItem, newItem)
  }

  // 5. Ender IO dust unification (guarded so removing Ender IO later will not error)
  if (Platform.isLoaded('enderio')) {
    const enderioInputTagReplacements = [
      ['enderio:powdered_coal', '#c:dusts/coal'],
      ['enderio:powdered_copper', '#c:dusts/copper'],
      ['enderio:powdered_gold', '#c:dusts/gold'],
      ['enderio:powdered_iron', '#c:dusts/iron'],
      ['enderio:powdered_lapis_lazuli', '#c:dusts/lapis'],
      ['enderio:powdered_quartz', '#c:dusts/quartz'],
      ['enderio:powdered_obsidian', '#c:dusts/obsidian'],
      ['enderio:powdered_ender_pearl', '#c:dusts/ender_pearl']
    ]

    for (const [oldItem, tag] of enderioInputTagReplacements) {
      event.replaceInput({}, oldItem, tag)
    }

    const enderioOutputReplacements = [
      ['enderio:powdered_coal', 'hbm:powder_coal'],
      ['enderio:powdered_copper', 'hbm:powder_copper'],
      ['enderio:powdered_gold', 'hbm:powder_gold'],
      ['enderio:powdered_iron', 'hbm:powder_iron'],
      ['enderio:powdered_lapis_lazuli', 'hbm:powder_lapis'],
      ['enderio:powdered_quartz', 'hbm:powder_quartz'],
      ['enderio:powdered_obsidian', 'create:powdered_obsidian'],
      ['enderio:powdered_ender_pearl', 'ae2:ender_dust']
    ]

    for (const [oldItem, newItem] of enderioOutputReplacements) {
      event.replaceOutput({}, oldItem, newItem)
    }
  }
})
