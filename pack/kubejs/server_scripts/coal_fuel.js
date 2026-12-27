ServerEvents.recipes(event => {
  event.custom({
    type: 'create:mixing',
    heat_requirement: 'heated',
    ingredients: [
      { tag: 'minecraft:coals' },
      { tag: 'minecraft:coals' },
      {
        type: 'neoforge:single',
        fluid: 'minecraft:water',
        amount: 250
      }
    ],
    results: [
      {
        id: 'hbm:coalcreosote',
        amount: 250
      }
    ]
  }).id('createindustry:mixing/coalcreosote')
})
