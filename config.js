/*
 * 脆皮捏捏 · 总配置
 * ---------------------------------
 * 这个模板以 AhoStudio/cuipi-nienie 的 3D 蜡壳/黏土引擎为基础（MIT）。
 * 每个样本的模型和交互在 src/toys/ 下；同名的 chibi.js 是 Q 版样本。
 *
 * 想加自己的样本：在 src/toys/catalog.js 里注册，再把 id 加到 order 里。
 */
window.SQUISH_CONFIG = {
  gameTitle: "脆皮捏捏",
  // 实际启用 order 里的前几个样本；设为 24 时全部启用。
  levelCount: 24,
  order: [
    "tomato",
    "capybara-cookie",
    "chocolate",
    "seal",
    "apple",
    "rabbit-mochi",
    "egg",
    "shiba-dorayaki",
    "osmanthus",
    "panda-sesame",
    "strawberry-daifuku",
    "penguin-choco",
    "peach-jelly",
    "cat-pudding",
    "mango-sticky",
    "hamster-cheese",
    "avocado",
    "duck-yolk-pastry",
    "caramel-pudding",
    "fox-cookie",
    "macaron",
    "frog-mochi",
    "croissant",
    "whale-jelly"
  ]
};
