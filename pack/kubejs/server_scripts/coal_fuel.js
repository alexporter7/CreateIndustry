ServerEvents.recipes(event => {
  event.recipes.create.mixing(
    [Fluid.of('hbm:coalcreosote', 250)],
    [Fluid.of('minecraft:water', 250), '#minecraft:coals', '#minecraft:coals']
  ).heated().id('createindustry:mixing/coalcreosote')
})
