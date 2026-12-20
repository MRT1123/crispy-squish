'use strict';

// Category labels for the existing Q-version line. New library recipes assign
// their category from data; this map folds the v0.3.1 samples into the same
// navigation.
const QL_EXISTING_CATEGORY = {
  'capybara-cookie': '人气萌宠',
  'rabbit-mochi': '人气萌宠',
  'shiba-dorayaki': '人气萌宠',
  'panda-sesame': '人气萌宠',
  'hamster-cheese': '人气萌宠',
  'fox-cookie': '人气萌宠',
  'frog-mochi': '人气萌宠',
  'penguin-choco': '动物世界',
  'whale-jelly': '动物世界',
  'peach-jelly': '水果',
  'avocado': '水果',
  'mango-sticky': '美食饮品',
  'strawberry-daifuku': '甜点烘焙',
  'cat-pudding': '甜点烘焙',
  'duck-yolk-pastry': '甜点烘焙',
  'caramel-pudding': '甜点烘焙',
  'macaron': '甜点烘焙',
  'croissant': '甜点烘焙'
};

for (const [id, category] of Object.entries(QL_EXISTING_CATEGORY)) {
  if (chibiCatalog[id]) chibiCatalog[id].category = category;
}

// Builders for the large original library. The data file holds the recipes;
// this file turns them into playable soft-body toys.
(() => {
  const PAL = {
    orangeTabby: ['#fff2dd', '#f2b56c', '#d4843e'],
    corgi: ['#fff1d7', '#eab365', '#c8863f'],
    white: ['#fffdf8', '#f6efe4', '#e6d7c3'],
    goldenHamster: ['#ffe8ab', '#efbf63', '#cc8a3e'],
    redPanda: ['#ffe7d6', '#e79c68', '#b35c3c'],
    siamese: ['#fff8ea', '#eed8b5', '#c9a477'],
    ragdoll: ['#fffdf9', '#efe4da', '#d2c0b2'],
    britishBlue: ['#dfe6f0', '#a0adc0', '#6f7e93'],
    maineCoon: ['#f7e4c3', '#c1905a', '#83522a'],
    persian: ['#fffaf4', '#f3e8dc', '#d9c7b5'],
    grey: ['#f1f1f0', '#c1c0bd', '#8c8985'],
    blackCat: ['#5e555c', '#342c33', '#1c181d'],
    pomeranian: ['#ffe7c1', '#f4b062', '#d08539'],
    poodle: ['#f8e2cf', '#d49b6c', '#a26c44'],
    golden: ['#fff1c5', '#f1bc61', '#c78a37'],
    husky: ['#fbf9f4', '#c8c8c6', '#888986'],
    samoyed: ['#fffdf9', '#f5eee4', '#e2d6c6'],
    dachshund: ['#f4d8b0', '#bd7d49', '#83512d'],
    frenchie: ['#f4e4d0', '#c2aa94', '#85705f'],
    beagle: ['#fff6e5', '#dba66a', '#9e6235'],
    dutch: ['#fffdf8', '#f4ece1', '#d7c8b8'],
    lionhead: ['#fff2da', '#e8be7c', '#c18f55'],
    angora: ['#fffdf8', '#f6efe4', '#e4d6c4'],
    robo: ['#fdf5e8', '#e3c8a9', '#bd9977'],
    guineaPig: ['#fff7ef', '#d8a472', '#9d6a43'],
    chinchilla: ['#f4f3f0', '#bebcb8', '#88847f'],
    sugarGlider: ['#f7efe5', '#c5ad94', '#8c7561'],
    ferret: ['#fbf0df', '#d4bb98', '#a18763'],
    hedgehog: ['#f7e6d1', '#c69d77', '#89623f'],
    squirrel: ['#fff0d8', '#d9975d', '#a05f32'],
    chipmunk: ['#fff6e7', '#cc9054', '#8d5b33'],
    beaver: ['#fff0de', '#b27c4e', '#744a2a'],
    marmot: ['#fff4e0', '#d6b284', '#9b7a55'],
    dormouse: ['#fff7eb', '#d8c3a8', '#a58e73'],
    raccoon: ['#f5f1eb', '#b8b2a9', '#746f69'],
    otter: ['#fff2de', '#b9825b', '#7c4e31'],
    fennec: ['#fff2d8', '#edc58e', '#c38b52'],
    quokka: ['#fff1d6', '#d19b61', '#996134'],
    lion: ['#fff3d2', '#e6b564', '#b97b2e'],
    tiger: ['#fff0d7', '#f1a851', '#c87627'],
    elephant: ['#f2f5f7', '#bdc6ce', '#818c98'],
    giraffe: ['#fff1cc', '#e6b454', '#b47b2a'],
    zebra: ['#ffffff', '#f4f1e9', '#d2cbc0'],
    kangaroo: ['#f8e5c2', '#c9945a', '#956335'],
    alpaca: ['#fff8e7', '#e5d3b4', '#bfa47d'],
    polarBear: ['#ffffff', '#f2f2ef', '#d2d5d9'],
    koala: ['#f5f5f3', '#c8c9c5', '#8c8d8a'],
    sloth: ['#f4ead9', '#bea17d', '#876a4a'],
    owl: ['#f7ebd8', '#c5a37a', '#8a6c4d'],
    parrot: ['#f1ffe7', '#69b971', '#2f7a49'],
    toucan: ['#fff1d9', '#3e3a3d', '#1e1b1e'],
    flamingo: ['#fff0f5', '#f5a6be', '#d86c93'],
    peacock: ['#ecf9f8', '#4eb6b3', '#1f7b86'],
    swan: ['#ffffff', '#f8f6f0', '#ded8cd'],
    hummingbird: ['#f1fff1', '#6dc28b', '#2f8c5d'],
    robin: ['#fff4e7', '#d08b5f', '#955b3c'],
    pelican: ['#fff8ee', '#dfd3c3', '#b3a18e'],
    chick: ['#fffbe0', '#ffe16f', '#e5b63a'],
    dolphin: ['#f1f7fb', '#b4d3e7', '#7fa8c3'],
    shark: ['#f5f7f9', '#a8b4c0', '#6d7b88'],
    walrus: ['#f5ede2', '#bda68e', '#886d55'],
    seahorse: ['#fff0d5', '#e8b45d', '#b77b2d'],
    jellyfish: ['#f8f2ff', '#cbb9f1', '#907bc6'],
    octopus: ['#ffe8ef', '#e88ca6', '#bc5472'],
    crab: ['#ffe4d4', '#e9684a', '#b83d2c'],
    clownfish: ['#fff0d8', '#f28b3c', '#c85c1f'],
    turtle: ['#eaf4e5', '#8fb28e', '#567459'],
    starfish: ['#ffe6d8', '#f2a07c', '#c7694a'],
    bee: ['#fff6c5', '#f5d044', '#cf9d18'],
    butterfly: ['#fff5fb', '#ec9ac6', '#b45b99'],
    ladybug: ['#fff0e8', '#e54c3c', '#a71f1f'],
    snail: ['#fff5dd', '#d9b98e', '#a2825c'],
    spider: ['#efe9e7', '#6d5e63', '#3d3337'],
    caterpillar: ['#f1ffe4', '#8cc75b', '#558c33'],
    trex: ['#edf9e4', '#7fbc5a', '#487b36'],
    triceratops: ['#f1f7e8', '#8db88c', '#577a59'],
    stegosaurus: ['#f6f2dc', '#a6c16a', '#6c8241'],
    brachiosaurus: ['#f4f6e3', '#92b17a', '#607b51'],
    crocodile: ['#eef7dc', '#76a34a', '#3f6a28'],
    chameleon: ['#efffe4', '#5fbb70', '#2b7840'],
    citrusOrange: ['#fff4dd', '#f5b34d', '#d98424'],
    tangerine: ['#fff2d9', '#f6a13e', '#d67520'],
    lemon: ['#fffbe0', '#f7dd5b', '#dbb62f'],
    lime: ['#f7ffe6', '#b8d95e', '#7fa83c'],
    grapefruit: ['#fff0ed', '#f5b2a4', '#d87f75'],
    pomelo: ['#fffbe8', '#e7dfa6', '#c5b86d'],
    pear: ['#f6ffe9', '#d6df9d', '#a6b46a'],
    banana: ['#fff9d9', '#f6df6d', '#d9b43b'],
    pineapple: ['#fff4d1', '#ecc75a', '#c3952d'],
    kiwi: ['#f5f0e2', '#b9ad8c', '#8e7c58'],
    watermelon: ['#e9f8e1', '#7fb366', '#3f7f43'],
    cantaloupe: ['#fff1d9', '#e7bd82', '#bc8a52'],
    honeydew: ['#f8ffe9', '#d6e8b6', '#a6bf7e'],
    grape: ['#f6edff', '#b88de0', '#7b4ba8'],
    blueberry: ['#edf2ff', '#7f95dd', '#4a5cac'],
    raspberry: ['#fff0f2', '#e78999', '#bd5065'],
    blackberry: ['#f5eefb', '#7e5c86', '#3f2f4c'],
    cherryFruit: ['#ffeef0', '#e86671', '#b42d3e'],
    plum: ['#fff0f5', '#b66c9a', '#743d67'],
    apricot: ['#fff5e0', '#f0b974', '#c9864b'],
    nectarine: ['#fff0e0', '#ed9d72', '#c86a42'],
    pomegranate: ['#fff0ee', '#e46b64', '#b93135'],
    persimmon: ['#fff3dd', '#efae56', '#c4782c'],
    fig: ['#f9f0f7', '#9e6c8e', '#5e3d55'],
    lychee: ['#fff0f1', '#ed9ca6', '#c65e70'],
    longan: ['#fff0da', '#c59b6c', '#8f6639'],
    rambutan: ['#fff0ec', '#e87763', '#b5412e'],
    mangosteen: ['#f7eefc', '#976dba', '#5e3d73'],
    durian: ['#f6f6df', '#c9c27a', '#8f8a4a'],
    dragonfruit: ['#fff0f6', '#ef7ea0', '#c4456e'],
    passionfruit: ['#fff0ef', '#c86a83', '#803a52'],
    guava: ['#f7ffe9', '#a8c96f', '#6d8e46'],
    papaya: ['#fff0d5', '#f0a767', '#c57638'],
    coconut: ['#fff7e9', '#d3b48d', '#9a7a57'],
    starfruit: ['#fffbe2', '#e8d563', '#bfa635'],
    jackfruit: ['#f8f5dc', '#c7bb72', '#8d8648'],
    mulberry: ['#f5eefb', '#7c5b8e', '#402c4e'],
    gooseberry: ['#f7ffe3', '#b9d46d', '#80993e'],
    kumquat: ['#fff7d7', '#f4c44d', '#cb9225'],
    yuzu: ['#fffbe0', '#f0dc70', '#c9b038'],
    loquat: ['#fff2dd', '#efb56a', '#c27d38'],
    olive: ['#f6f7e4', '#a3aa5d', '#677035'],
    carrot: ['#fff2df', '#f2973f', '#c3661e'],
    radish: ['#fffdf7', '#f2eadf', '#d7c7b4'],
    cherryRadish: ['#fff0f1', '#ec6b7e', '#b8314d'],
    beet: ['#f6eaf6', '#b6427f', '#7d214f'],
    broccoli: ['#f1ffe7', '#6da95d', '#3e733c'],
    cauliflower: ['#fffdf2', '#eae1c7', '#c7b995'],
    cabbage: ['#f5ffe9', '#a7c47c', '#6c8d4f'],
    napa: ['#fbffe9', '#d8df9c', '#a2ac66'],
    bokchoy: ['#f2ffe8', '#90bf75', '#568a49'],
    kale: ['#f0ffe4', '#5b9b5a', '#2f633d'],
    lettuce: ['#f7ffe4', '#bfd97c', '#8ba85a'],
    asparagus: ['#f5ffe6', '#81b05f', '#4e783d'],
    celery: ['#f8ffe8', '#b3cd7d', '#768f50'],
    cucumber: ['#f5ffe7', '#9fc56b', '#5c8640'],
    zucchini: ['#f6ffe8', '#8fbd72', '#507d43'],
    eggplant: ['#f7edff', '#7b4e98', '#4c2f62'],
    redPepper: ['#fff0ec', '#ef6d57', '#b9322b'],
    yellowPepper: ['#fffbe0', '#f4d44c', '#c8a52a'],
    chili: ['#fff0ec', '#e8523a', '#b0251f'],
    pumpkin: ['#fff3db', '#ef9a36', '#b8641b'],
    potato: ['#fff5df', '#d9b379', '#9e7b4c'],
    sweetPotato: ['#fff1db', '#d98d63', '#9e5537'],
    taro: ['#f8f0f8', '#b49abb', '#7c6486'],
    yam: ['#fbf5e8', '#c9b38f', '#927b59'],
    onion: ['#fff4f4', '#e5b9c2', '#b77f91'],
    garlic: ['#fffdf5', '#eee4cf', '#c9bca2'],
    leek: ['#f8fff2', '#b6d68c', '#7ea658'],
    corn: ['#fff9d9', '#f5dc62', '#d6ad28'],
    peas: ['#f7ffe6', '#9fc85d', '#618b39'],
    mushroom: ['#fff6e8', '#caa77b', '#8e6c49'],
    shiitake: ['#fff2e0', '#946b4c', '#5c3f2c'],
    enoki: ['#fffdf1', '#ead5a9', '#c4a97b'],
    lotus: ['#fffbf0', '#e7d6b3', '#baa277'],
    bamboo: ['#fffbe5', '#dcc37c', '#a68848'],
    okra: ['#f4ffe4', '#89b75f', '#4e7438'],
    bitterMelon: ['#f2ffe4', '#7fae61', '#426f39'],
    donut: ['#fff4e8', '#e8b875', '#c48d4c'],
    cupcake: ['#fff7e8', '#f3d9ae', '#dbb27d'],
    cake: ['#fff8ee', '#f4ddc0', '#ddba92'],
    swissRoll: ['#fff7ee', '#f2d7b8', '#dab58d'],
    cheesecake: ['#fffaf0', '#f5e5c8', '#dec49d'],
    brownie: ['#f4e8dc', '#5f3e2c', '#3b2519'],
    cookie: ['#fff4e2', '#e8c18c', '#c2915c'],
    waffle: ['#fff1d5', '#e8bd75', '#c18e4c'],
    pancake: ['#fff6df', '#efc98a', '#d19d5b'],
    churro: ['#fff6e4', '#dba668', '#ab7742'],
    creamPuff: ['#fff8e8', '#f2d7ab', '#dab77f'],
    eclair: ['#fff4e5', '#e8bd8c', '#be8b5e'],
    tart: ['#fff8e9', '#f4d49c', '#d5a352'],
    pie: ['#fff2de', '#e6b37a', '#c1874a'],
    tiramisu: ['#fff8ef', '#e2bf94', '#b8885e'],
    pannaCotta: ['#fffdf7', '#f8efdf', '#e8d9c0'],
    mousse: ['#fff5f8', '#f7c5d7', '#dc84a1'],
    iceCream: ['#fff7f2', '#f5c7d0', '#e2869f'],
    popsicle: ['#fff7f9', '#f2a5c2', '#d5678b'],
    sundae: ['#fff9f3', '#f3d4b7', '#d7a881'],
    milkshake: ['#fff9f2', '#f0d0be', '#d4a58e'],
    lollipop: ['#fff5fb', '#f4a7d2', '#d85d9f'],
    gummy: ['#fff7d9', '#f4cf67', '#dba62d'],
    marshmallow: ['#fffdf9', '#f9f1e6', '#e8d9c7'],
    truffle: ['#f8ecdf', '#6e4a35', '#3e281a'],
    toffee: ['#fff1d9', '#d69c52', '#a26e32'],
    meringue: ['#fffaf5', '#f8e3da', '#edcebf'],
    baklava: ['#fff7e1', '#edc88a', '#c69548'],
    mooncake: ['#fff6e3', '#e6b974', '#b78545'],
    taiyaki: ['#fff4e0', '#e6b46c', '#bb8546'],
    crepe: ['#fff5e9', '#f0cf9f', '#d4a567'],
    cremeBrulee: ['#fff9e5', '#f2d488', '#d4a43e'],
    eggTart: ['#fff8e9', '#f4d498', '#d6a355'],
    onigiri: ['#fffdf7', '#f7f0e1', '#e5d7bc'],
    sushi: ['#fff9ef', '#f7e3c6', '#e7c79a'],
    xiaolongbao: ['#fffdf6', '#f8eedc', '#e8d4b4'],
    dumpling: ['#fffdf5', '#f9eedb', '#ebd6b5'],
    bao: ['#fffdf4', '#f7eddb', '#e5d2b1'],
    shaomai: ['#fff8e6', '#f5daa4', '#d9b36c'],
    ramen: ['#fff6e2', '#f0c98c', '#c99553'],
    udon: ['#fff8e8', '#f3dab1', '#d8b78a'],
    takoyaki: ['#fff2df', '#d59a5b', '#9c6635'],
    okonomiyaki: ['#fff3dc', '#e2b16d', '#b17b3e'],
    tempura: ['#fff6dd', '#f1cc7b', '#c79645'],
    burger: ['#fff5e0', '#e8bd77', '#bf8745'],
    pizza: ['#fff4db', '#f2c573', '#cf9342'],
    hotdog: ['#fff6e1', '#ecc486', '#c58a4f'],
    sandwich: ['#fff8e8', '#f0dfb8', '#d0b284'],
    friesBox: ['#fff7e5', '#e25a45', '#b02f2a'],
    omurice: ['#fffba0', '#f7e08d', '#dcb544'],
    bubbleTea: ['#fff4e8', '#d8aa7b', '#a17248'],
    latte: ['#fff8ef', '#e6c7a4', '#ba8e66'],
    matchaLatte: ['#f6ffe8', '#c5d998', '#8fa95e'],
    orangeJuice: ['#fff4dc', '#f6b351', '#d98422'],
    hotCocoa: ['#fff4ea', '#c79572', '#875b3e'],
    lemonSoda: ['#fffbe0', '#f4dc62', '#d7b32d'],
    pug: ['#f7ead7', '#c7a478', '#8f6c46'],
    chihuahua: ['#fff6e6', '#e0bd8e', '#b78958'],
    akita: ['#fff4df', '#e2a45e', '#b27136'],
    labrador: ['#fff2d5', '#e9bf73', '#bd8b43'],
    russianBlue: ['#edf4f9', '#9cb6c7', '#658195'],
    bengal: ['#fff0d6', '#e0a15d', '#9d6434'],
    sphynx: ['#ffece9', '#efc6c0', '#c89a94'],
    fancyRat: ['#f9f6f1', '#c8bfb4', '#8d8276'],
    borderCollie: ['#f7f4ee', '#b7b3ad', '#57534f'],
    schnauzer: ['#f5f5f4', '#9a9a98', '#5f5f5d'],
    basset: ['#fff1e4', '#c38f6a', '#865938'],
    deer: ['#fff0d9', '#cf9a65', '#936237'],
    reindeer: ['#f3e4cf', '#b68d63', '#7b5a3a'],
    arcticFox: ['#ffffff', '#f0f0ed', '#c9d0d6'],
    meerkat: ['#f8e7ca', '#c59a66', '#8d643c'],
    camel: ['#fff0d0', '#d7a35f', '#a37539'],
    bison: ['#f5e6d2', '#9b6d4a', '#5f3e2c'],
    seaLion: ['#f6e8d3', '#c59b71', '#916942'],
    pufferfish: ['#fff6d6', '#f4d96a', '#d1aa2e'],
    axolotl: ['#fff0f8', '#f4a3c9', '#cf6d9d'],
    bayberry: ['#fff0f4', '#d87798', '#9b345e'],
    blackcurrant: ['#f3edff', '#5f457a', '#342347'],
    redcurrant: ['#fff0f0', '#ec6d74', '#b6323e'],
    prune: ['#f4e6f6', '#7a4f8f', '#472a5c'],
    greenJujube: ['#f6ffe7', '#b8d96a', '#7f9f3e'],
    seaBuckthorn: ['#fff5da', '#f1b34f', '#c47f26'],
    cactus: ['#f1ffe4', '#74b26f', '#3f7c45'],
    succulent: ['#f5ffe9', '#b0d99a', '#78a86c'],
    sunflower: ['#fffbe3', '#f6d64f', '#d8a728'],
    rose: ['#fff0f3', '#ed8eaa', '#bf486c'],
    tulip: ['#fff0f4', '#f2a6bf', '#d16b8e'],
    daisy: ['#fffdf4', '#f8f0df', '#e3d2b3'],
    cherryBlossom: ['#fff4f8', '#f8c5d9', '#e18aae'],
    lotus: ['#fff4f8', '#f9c4d6', '#e189a7'],
    clover: ['#f6ffe8', '#9ed27a', '#5e9b49'],
    lavender: ['#f8f4ff', '#c9b4e8', '#8c72ba'],
    unicorn: ['#ffffff', '#f8e6f4', '#d8b6e0'],
    dragon: ['#f0fff5', '#6cc4a0', '#327d71'],
    ghost: ['#f8fbff', '#e3ecf7', '#c4d3e8'],
    slime: ['#f4ffe0', '#95e05d', '#4fa83b'],
    mermaid: ['#f2fdff', '#a1e1e6', '#63a8c9'],
    angel: ['#fffef8', '#fff2d9', '#e8d3a8'],
    devil: ['#fff0ee', '#e76d7a', '#a92d45'],
    fairy: ['#fff4fb', '#f3b8dd', '#bf7aba'],
    wizard: ['#f3f1ff', '#b6a8dd', '#6f5ba8'],
    robot: ['#f5f7fa', '#b6c2d0', '#6e7d90'],
    coffee: ['#fff9f2', '#f1e1c8', '#c9b08f'],
    alarmClock: ['#fff0f2', '#e8b8c2', '#c47c8c'],
    camera: ['#f7f7f4', '#c7c9c4', '#6d7375'],
    controller: ['#f1f4ff', '#b7c3ee', '#6e7fc2'],
    book: ['#eef3ff', '#9fb7df', '#5b7aa7'],
    pencil: ['#fff7d6', '#f1d65d', '#c9a228'],
    candle: ['#fff5f0', '#f6dfd4', '#dab7a9'],
    giftBox: ['#fff0f5', '#eaaec5', '#b45f8a'],
    balloon: ['#fff2f7', '#f0a7c4', '#c66e92'],
    heart: ['#fff0f2', '#f38b9a', '#c94a5e']
  };

  const FORMS = {
    pet: { sx: 1.0, sy: 0.94, sz: 0.82 },
    squat: { sx: 1.05, sy: 0.88, sz: 0.80 },
    round: { sx: 1.0, sy: 0.98, sz: 0.84 },
    pear: { sx: 0.95, sy: 1.03, sz: 0.84, taper: 0.12 },
    tall: { sx: 0.88, sy: 1.06, sz: 0.82 },
    long: { sx: 0.64, sy: 1.04, sz: 0.64, taper: 0.04 },
    flat: { sx: 1.10, sy: 0.86, sz: 0.62 },
    wide: { sx: 1.16, sy: 0.82, sz: 0.68 },
    disc: { sx: 1.05, sy: 1.04, sz: 0.50 },
    star: { sx: 1.0, sy: 1.0, sz: 0.76, flutes: 0.14, fluteCount: 5 },
    bloom: { sx: 1.0, sy: 1.0, sz: 0.78, flutes: 0.10, fluteCount: 6 },
    heart: {
      sx: 1.0, sy: 0.96, sz: 0.82, taper: 0.24,
      bumps: [
        { dir: [-0.36, 0.62, 0.16], width: 0.34, amp: 0.22, stretch: 0.04 },
        { dir: [0.36, 0.62, 0.16], width: 0.34, amp: 0.22, stretch: 0.04 }
      ]
    }
  };

  const EARS = {
    cat: [
      { dir: [-0.38, 0.84, 0.08], width: 0.19, amp: 0.20, stretch: 0.17 },
      { dir: [0.38, 0.84, 0.08], width: 0.19, amp: 0.20, stretch: 0.17 }
    ],
    corgi: [
      { dir: [-0.42, 0.82, 0.08], width: 0.22, amp: 0.24, stretch: 0.22 },
      { dir: [0.42, 0.82, 0.08], width: 0.22, amp: 0.24, stretch: 0.22 }
    ],
    bunny: [
      { dir: [-0.24, 0.90, 0.18], width: 0.19, amp: 0.18, stretch: 0.50 },
      { dir: [0.24, 0.90, 0.18], width: 0.19, amp: 0.18, stretch: 0.50 }
    ],
    lop: [
      { dir: [-0.78, 0.18, 0.20], width: 0.26, amp: 0.25, stretch: -0.26 },
      { dir: [0.78, 0.18, 0.20], width: 0.26, amp: 0.25, stretch: -0.26 }
    ],
    small: [
      { dir: [-0.40, 0.84, 0.06], width: 0.14, amp: 0.12, stretch: 0.05 },
      { dir: [0.40, 0.84, 0.06], width: 0.14, amp: 0.12, stretch: 0.05 }
    ],
    round: [
      { dir: [-0.40, 0.83, 0.06], width: 0.22, amp: 0.18, stretch: 0.05 },
      { dir: [0.40, 0.83, 0.06], width: 0.22, amp: 0.18, stretch: 0.05 }
    ],
    big: [
      { dir: [-0.42, 0.82, 0.06], width: 0.28, amp: 0.24, stretch: 0.06 },
      { dir: [0.42, 0.82, 0.06], width: 0.28, amp: 0.24, stretch: 0.06 }
    ],
    floppy: [
      { dir: [-0.72, 0.22, 0.18], width: 0.25, amp: 0.22, stretch: -0.18 },
      { dir: [0.72, 0.22, 0.18], width: 0.25, amp: 0.22, stretch: -0.18 }
    ],
    fin: [
      { dir: [-0.82, 0.04, 0.22], width: 0.26, amp: 0.16, stretch: 0.0 },
      { dir: [0.82, 0.04, 0.22], width: 0.26, amp: 0.16, stretch: 0.0 }
    ],
    finBack: [{ dir: [0, 0.94, -0.05], width: 0.24, amp: 0.18, stretch: 0.30 }],
    wing: [
      { dir: [-0.80, 0.16, -0.08], width: 0.32, amp: 0.20, stretch: 0.05 },
      { dir: [0.80, 0.16, -0.08], width: 0.32, amp: 0.20, stretch: 0.05 }
    ],
    antenna: [
      { dir: [-0.22, 0.93, 0.05], width: 0.06, amp: 0.03, stretch: 0.36 },
      { dir: [0.22, 0.93, 0.05], width: 0.06, amp: 0.03, stretch: 0.36 }
    ],
    claw: [
      { dir: [-0.86, -0.08, 0.14], width: 0.26, amp: 0.22, stretch: -0.05 },
      { dir: [0.86, -0.08, 0.14], width: 0.26, amp: 0.22, stretch: -0.05 }
    ],
    tentacle: [
      { dir: [-0.62, -0.60, 0.20], width: 0.22, amp: 0.20, stretch: -0.12 },
      { dir: [0.62, -0.60, 0.20], width: 0.22, amp: 0.20, stretch: -0.12 },
      { dir: [-0.28, -0.84, 0.10], width: 0.21, amp: 0.18, stretch: -0.10 },
      { dir: [0.28, -0.84, 0.10], width: 0.21, amp: 0.18, stretch: -0.10 }
    ],
    horn: [
      { dir: [-0.24, 0.90, 0.06], width: 0.08, amp: 0.06, stretch: 0.22 },
      { dir: [0.24, 0.90, 0.06], width: 0.08, amp: 0.06, stretch: 0.22 }
    ],
    elephant: [
      { dir: [-0.78, 0.20, 0.10], width: 0.42, amp: 0.34, stretch: 0.06 },
      { dir: [0.78, 0.20, 0.10], width: 0.42, amp: 0.34, stretch: 0.06 }
    ],
    koala: [
      { dir: [-0.44, 0.83, 0.05], width: 0.32, amp: 0.27, stretch: 0.06 },
      { dir: [0.44, 0.83, 0.05], width: 0.32, amp: 0.27, stretch: 0.06 }
    ],
    spider: [
      { dir: [-0.78, -0.08, 0.12], width: 0.17, amp: 0.14, stretch: -0.06 },
      { dir: [0.78, -0.08, 0.12], width: 0.17, amp: 0.14, stretch: -0.06 },
      { dir: [-0.60, -0.48, 0.12], width: 0.17, amp: 0.14, stretch: -0.06 },
      { dir: [0.60, -0.48, 0.12], width: 0.17, amp: 0.14, stretch: -0.06 },
      { dir: [-0.34, -0.78, 0.10], width: 0.16, amp: 0.12, stretch: -0.05 },
      { dir: [0.34, -0.78, 0.10], width: 0.16, amp: 0.12, stretch: -0.05 }
    ],
    shell: [{ dir: [0.64, -0.02, -0.30], width: 0.36, amp: 0.30, stretch: 0.0 }]
  };

  const EAR_INNER = {
    cat: [[-0.38, 0.84, 0.08, 0.043, 0.060], [0.38, 0.84, 0.08, 0.043, 0.060]],
    corgi: [[-0.42, 0.82, 0.08, 0.050, 0.070], [0.42, 0.82, 0.08, 0.050, 0.070]],
    bunny: [[-0.24, 0.90, 0.18, 0.043, 0.095], [0.24, 0.90, 0.18, 0.043, 0.095]],
    lop: [[-0.76, 0.17, 0.28, 0.050, 0.090], [0.76, 0.17, 0.28, 0.050, 0.090]],
    small: [[-0.40, 0.84, 0.06, 0.031, 0.040], [0.40, 0.84, 0.06, 0.031, 0.040]],
    round: [[-0.40, 0.83, 0.06, 0.046, 0.052], [0.40, 0.83, 0.06, 0.046, 0.052]],
    big: [[-0.42, 0.82, 0.06, 0.058, 0.066], [0.42, 0.82, 0.06, 0.058, 0.066]],
    floppy: [[-0.72, 0.22, 0.26, 0.050, 0.080], [0.72, 0.22, 0.26, 0.050, 0.080]],
    elephant: [[-0.78, 0.20, 0.18, 0.090, 0.120], [0.78, 0.20, 0.18, 0.090, 0.120]],
    koala: [[-0.44, 0.83, 0.10, 0.085, 0.095], [0.44, 0.83, 0.10, 0.085, 0.095]]
  };

  const FINISH = {
    satin: { rough: 0.34, coat: 0.42, coatRough: 0.27, sheen: 0.10, speck: 0.038, grain: 0.22 },
    gloss: { rough: 0.27, coat: 0.62, coatRough: 0.18, sheen: 0.14, speck: 0.032, grain: 0.15 },
    matte: { rough: 0.47, coat: 0.18, coatRough: 0.40, sheen: 0.06, speck: 0.050, grain: 0.50 },
    jelly: { rough: 0.22, coat: 0.70, coatRough: 0.15, sheen: 0.16, speck: 0.025, grain: 0.14 }
  };

  const FILL = {
    milk: { top: '#fffef9', mid: '#f9eedb', bottom: '#eed8b6', speck: 'rgba(188,146,96,.20)', swirl: 'rgba(255,253,247,.38)' },
    cookie: { top: '#fff4df', mid: '#f4d6a4', bottom: '#dfb276', speck: 'rgba(86,52,27,.32)', swirl: 'rgba(255,251,241,.35)' },
    mochi: { top: '#fffaf8', mid: '#f8e9e4', bottom: '#ecd0cb', speck: 'rgba(224,148,158,.24)', swirl: 'rgba(255,252,251,.42)' },
    cream: { top: '#fffaf2', mid: '#f8e8cc', bottom: '#edd1a5', speck: 'rgba(188,146,96,.20)', swirl: 'rgba(255,252,246,.38)' },
    matcha: { top: '#f7ffe8', mid: '#cfe2a8', bottom: '#a8c077', speck: 'rgba(78,100,40,.18)', swirl: 'rgba(255,255,245,.35)' },
    choco: { top: '#fff2e2', mid: '#a56745', bottom: '#5d3420', speck: 'rgba(60,35,20,.35)', swirl: 'rgba(255,225,190,.25)' }
  };

  function parseHex(hex) {
    let h = String(hex || '#000').replace('#', '');
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function mixHex(a, b, t) {
    const A = parseHex(a), B = parseHex(b);
    return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
  }
  function lighten(hex, t) { return mixHex(hex, '#ffffff', t); }
  function darken(hex, t) { return mixHex(hex, '#1d1614', t); }
  function rgba(hex, alpha) {
    const [r, g, b] = parseHex(hex);
    return `rgba(${r},${g},${b},${alpha})`;
  }
  function lum(hex) {
    const [r, g, b] = parseHex(hex).map((v) => v / 255);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function rgb01(hex) { return parseHex(hex).map((v) => v / 255); }

  function paletteOf(rec) {
    if (Array.isArray(rec.colors)) return rec.colors;
    return PAL[rec.palette] || PAL.white;
  }
  function backgroundOf(rec, p) {
    return rec.background || mixHex(mixHex(p[0], p[2], 0.24), '#ffffff', 0.70);
  }

  function shapeOf(rec) {
    const base = (rec.form && typeof rec.form === 'object') ? rec.form : (FORMS[rec.form || 'pet'] || FORMS.pet);
    const bumps = [...(base.bumps || [])];
    const earList = Array.isArray(rec.ears) ? rec.ears : rec.ears ? [rec.ears] : [];
    for (const ear of earList) if (EARS[ear]) bumps.push(...EARS[ear]);
    if (rec.bumps) bumps.push(...rec.bumps);
    const merged = { ...base, ...(rec.shape || {}) };
    merged.bumps = bumps;
    return makeChibiShape(merged);
  }

  function faceBase(rec, p) {
    const marks = rec.marks || [];
    const darkBody = lum(p[1]) < 0.42 || lum(p[2]) < 0.34;
    const masked = marks.includes('mask');
    const eyeColor = rec.eyeColor || ((darkBody || masked) ? '#f6d17a' : '#3b2a23');
    const muzzle = rec.muzzle || ((darkBody || masked) ? 'rgba(255,249,236,.90)' : 'rgba(255,248,234,.55)');
    return {
      eyeStyle: rec.eyes || 'open', eyeColor, eyeColor2: rec.eyeColor2, eyeScale: rec.eyeScale ?? 1, muzzle,
      blush: rec.blush || 'rgba(232,132,136,.44)',
      darkBody, masked
    };
  }

  function drawPetFace(g, rec, p) {
    const b = faceBase(rec, p);
    const face = rec.face || 'cat';
    const eye = {
      eyeStyle: b.eyeStyle, eyeColor: b.eyeColor,
      eyeRX: 0.054 * b.eyeScale, eyeRY: 0.066 * b.eyeScale,
      ...(b.eyeColor2 ? { eyeColor2: b.eyeColor2 } : {})
    };
    if (b.darkBody) chibiSoftEllipse(g, 0, -0.035, 0.33, 0.22, 'rgba(255,249,236,.20)');
    if (face === 'cat') {
      chibiFace(g, { ...eye, muzzle: b.muzzle, muzzleY: 0.075, muzzleRX: 0.22, muzzleRY: 0.16,
        nose: rec.nose || '#d98b91', noseRX: 0.022, noseRY: 0.018, mouth: rec.mouth || 'w', mouthY: 0.060,
        whiskers: 'rgba(90,60,40,.32)', blush: b.blush });
    } else if (face === 'dog') {
      chibiFace(g, { ...eye, muzzle: rec.muzzle || 'rgba(255,249,236,.82)', muzzleY: 0.080, muzzleRX: 0.23, muzzleRY: 0.17,
        nose: rec.nose || '#49332a', noseRX: 0.026, noseRY: 0.021, mouth: rec.mouth || 'w', mouthY: 0.062, blush: b.blush });
    } else if (face === 'bear') {
      chibiFace(g, { ...eye, muzzle: rec.muzzle || 'rgba(255,248,233,.74)', muzzleY: 0.078, muzzleRX: 0.22, muzzleRY: 0.17,
        nose: rec.nose || '#49332a', noseRX: 0.028, noseRY: 0.022, mouth: rec.mouth || 'w', mouthY: 0.062, blush: b.blush });
    } else if (face === 'rodent') {
      chibiFace(g, { ...eye, muzzle: rec.muzzle || 'rgba(255,249,236,.76)', muzzleY: 0.078, muzzleRX: 0.21, muzzleRY: 0.16,
        nose: rec.nose || '#d98b91', noseRX: 0.022, noseRY: 0.018, mouth: rec.mouth || 'w', mouthY: 0.060,
        whiskers: 'rgba(90,60,40,.32)', blush: b.blush });
      g.fillStyle = '#fffdf6'; g.strokeStyle = 'rgba(120,80,50,.25)'; g.lineWidth = 0.008;
      g.fillRect(-0.022, 0.095, 0.018, 0.036); g.fillRect(0.004, 0.095, 0.018, 0.036);
      g.strokeRect(-0.022, 0.095, 0.018, 0.036); g.strokeRect(0.004, 0.095, 0.018, 0.036);
    } else if (face === 'bunny') {
      chibiFace(g, { ...eye, nose: rec.nose || '#d98b91', noseRX: 0.021, noseRY: 0.017,
        mouth: rec.mouth || 'w', mouthY: 0.060, blush: b.blush });
    } else if (face === 'simple') {
      chibiFace(g, { ...eye, ...(rec.muzzle ? { muzzle: rec.muzzle } : {}), ...(rec.nose ? { nose: rec.nose } : {}),
        ...(rec.noseRX ? { noseRX: rec.noseRX } : {}), ...(rec.noseRY ? { noseRY: rec.noseRY } : {}),
        mouth: rec.mouth || 'w', mouthY: rec.mouthY ?? 0.050, mouthWidth: rec.mouthWidth, blush: b.blush });
    } else if (face === 'bird') {
      chibiFace(g, { ...eye, ...(rec.muzzle ? { muzzle: rec.muzzle, muzzleY: rec.muzzleY ?? 0.070, muzzleRX: rec.muzzleRX ?? 0.18, muzzleRY: rec.muzzleRY ?? 0.14 } : {}),
        mouth: 'none', blush: b.blush });
      const beakColor = rec.beakColor || '#e9a53a';
      if (rec.beak === 'duck') chibiDuckBill(g, 0, 0.030, rec.beakWidth || 0.11, rec.beakHeight || 0.045, beakColor);
      else if (rec.beak === 'big') chibiBeak(g, -0.002, rec.beakWidth || 0.115, beakColor);
      else chibiBeak(g, 0.000, rec.beakWidth || 0.085, beakColor);
    } else if (face === 'fish') {
      chibiFace(g, { ...eye, mouth: rec.mouth || 'w', mouthY: rec.mouthY ?? 0.060, mouthColor: rec.mouthColor, blush: b.blush });
    } else if (face === 'koala') {
      chibiFace(g, { ...eye, nose: rec.nose || '#3a3434', noseRX: rec.noseRX ?? 0.078, noseRY: rec.noseRY ?? 0.072, noseY: rec.noseY ?? 0.015,
        mouth: rec.mouth || 'w', mouthY: 0.090, mouthWidth: 0.014, blush: b.blush });
    } else if (face === 'elephant') {
      chibiFace(g, { ...eye, mouth: rec.mouth || 'none', mouthY: 0.080, blush: b.blush });
      const tc = rec.trunkColor || darken(p[1], 0.08);
      g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
      g.strokeStyle = tc; g.lineWidth = rec.trunkWidth || 0.15;
      g.beginPath(); g.moveTo(0, 0.012); g.quadraticCurveTo(0.015, 0.17, 0.07, 0.28); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 0.027;
      g.beginPath(); g.moveTo(-0.03, 0.05); g.quadraticCurveTo(-0.02, 0.16, 0.015, 0.23); g.stroke();
      g.restore();
      chibiSoftEllipse(g, 0.055, 0.28, 0.028, 0.022, 'rgba(80,70,70,.38)');
    } else {
      chibiFace(g, { ...eye, muzzle: b.muzzle, muzzleY: 0.075, muzzleRX: 0.22, muzzleRY: 0.16,
        nose: rec.nose || '#49332a', mouth: rec.mouth || 'w', mouthY: 0.060, blush: b.blush });
    }
  }

  function drawPetMarks(g, rec, p) {
    const marks = rec.marks || [];
    const ink = rec.markColor || darken(p[2], 0.35);
    for (const mark of marks) {
      if (mark === 'tabby' || mark === 'stripes') {
        g.save(); g.strokeStyle = rgba(ink, 0.34); g.lineWidth = 0.022; g.lineCap = 'round';
        for (const [x0, y0, x1, y1] of [[0, -0.27, 0, -0.16], [-0.11, -0.25, -0.13, -0.15], [0.11, -0.25, 0.13, -0.15],
          [-0.34, -0.06, -0.25, -0.02], [0.34, -0.06, 0.25, -0.02]]) {
          g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
        }
        g.restore();
      } else if (mark === 'headStripe') {
        chibiSoftEllipse(g, 0, -0.205, 0.060, 0.150, 'rgba(255,252,243,.72)');
      } else if (mark === 'whiteCheeks') {
        chibiSoftEllipse(g, -0.31, 0.065, 0.150, 0.110, 'rgba(255,251,241,.80)');
        chibiSoftEllipse(g, 0.31, 0.065, 0.150, 0.110, 'rgba(255,251,241,.80)');
      } else if (mark === 'eyebrows') {
        chibiSoftEllipse(g, -0.155, -0.175, 0.048, 0.028, 'rgba(255,251,241,.78)');
        chibiSoftEllipse(g, 0.155, -0.175, 0.048, 0.028, 'rgba(255,251,241,.78)');
      } else if (mark === 'whiteChest') {
        chibiSoftEllipse(g, 0, 0.30, 0.30, 0.14, 'rgba(255,251,241,.78)');
      } else if (mark === 'mask') {
        chibiSoftEllipse(g, 0, -0.040, 0.37, 0.175, rgba(rec.maskColor || darken(p[2], 0.55), 0.92));
      } else if (mark === 'maskLight') {
        chibiSoftEllipse(g, 0, -0.040, 0.31, 0.135, 'rgba(255,251,241,.54)');
      } else if (mark === 'blackPatches') {
        chibiSoftEllipse(g, -0.34, -0.16, 0.20, 0.20, 'rgba(34,28,26,.84)');
        chibiSoftEllipse(g, 0.30, 0.26, 0.20, 0.16, 'rgba(34,28,26,.84)');
      } else if (mark === 'calicoPatches') {
        chibiSoftEllipse(g, -0.34, -0.13, 0.20, 0.18, 'rgba(226,128,61,.76)');
        chibiSoftEllipse(g, 0.32, -0.16, 0.18, 0.18, 'rgba(36,30,28,.80)');
        chibiSoftEllipse(g, 0.15, 0.29, 0.20, 0.14, 'rgba(226,128,61,.66)');
      } else if (mark === 'spots') {
        chibiScatter(g, 31, 10, -0.42, 0.42, -0.20, 0.34, rgba(rec.spotColor || ink, rec.spotAlpha || 0.45), 0.022, 0.045, 1.25);
      } else if (mark === 'smallSpots') {
        chibiScatter(g, 41, 18, -0.44, 0.44, -0.24, 0.38, rgba(rec.spotColor || ink, rec.spotAlpha || 0.42), 0.012, 0.026, 1.0);
      } else if (mark === 'tanMark') {
        chibiSoftEllipse(g, 0, 0.28, 0.28, 0.15, 'rgba(196,137,77,.45)');
      } else if (mark === 'chestPatch') {
        chibiSoftEllipse(g, 0, 0.27, 0.29, 0.15, rec.chestColor || 'rgba(255,251,241,.78)');
      } else if (mark === 'eyeDiscs') {
        for (const side of [-1, 1]) chibiSoftEllipse(g, side * 0.205, -0.055, 0.145, 0.170, rec.eyeDiscColor || 'rgba(255,247,232,.86)');
      } else if (mark === 'gills') {
        g.save(); g.strokeStyle = rgba(rec.gillColor || darken(p[2], 0.20), 0.38); g.lineWidth = 0.018; g.lineCap = 'round';
        for (const side of [-1, 1]) for (let k = 0; k < 3; k++) {
          const r = 0.085 - k * 0.020;
          g.beginPath(); g.ellipse(side * 0.225, 0.055, 0.035, r, 0, side > 0 ? -0.9 : Math.PI - 0.9, side > 0 ? 0.9 : Math.PI + 0.9); g.stroke();
        }
        g.restore();
      } else if (mark === 'tusks') {
        g.fillStyle = rec.tuskColor || '#fff8ea'; g.strokeStyle = 'rgba(120,85,45,.25)'; g.lineWidth = 0.007;
        for (const side of [-1, 1]) {
          g.beginPath(); g.moveTo(side * 0.13, 0.06); g.quadraticCurveTo(side * 0.145, 0.18, side * 0.10, 0.25);
          g.quadraticCurveTo(side * 0.08, 0.16, side * 0.075, 0.085); g.closePath(); g.fill(); g.stroke();
        }
      } else if (mark === 'zebraStripes') {
        g.save(); g.strokeStyle = rgba(rec.stripeColor || '#3d3937', rec.stripeAlpha || 0.62); g.lineWidth = 0.045; g.lineCap = 'round';
        for (const [x1, y1, x2, y2] of [[-0.36, -0.22, 0.36, -0.17], [-0.40, -0.10, 0.40, -0.05], [-0.32, -0.34, 0.32, -0.29]]) {
          g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(0, y1 - 0.04, x2, y2); g.stroke();
        }
        g.restore();
      } else if (mark === 'beeStripes') {
        for (const y of [-0.29, -0.15, 0.27]) chibiSoftEllipse(g, 0, y, 0.47, 0.060, rgba(rec.stripeColor || '#2c2a2a', 0.62));
      } else if (mark === 'giraffeSpots') {
        chibiScatter(g, 51, 9, -0.40, 0.40, -0.22, 0.36, rgba(rec.spotColor || '#b67a2f', 0.62), 0.038, 0.072, 1.22);
      } else if (mark === 'ladybugSpots') {
        chibiScatter(g, 53, 8, -0.38, 0.38, -0.24, 0.32, rgba(rec.spotColor || '#211d1c', 0.82), 0.040, 0.075, 1.15);
      } else if (mark === 'turtleShell') {
        chibiSoftEllipse(g, 0, -0.270, 0.49, 0.250, rgba(rec.shellColor || p[2], 0.62));
        g.save(); g.strokeStyle = rgba(rec.shellLineColor || '#3c5633', 0.42); g.lineWidth = 0.018;
        for (const x of [-0.30, -0.15, 0, 0.15, 0.30]) { g.beginPath(); g.ellipse(x, -0.270, 0.090, 0.210, 0, 0, Math.PI); g.stroke(); }
        g.beginPath(); g.moveTo(-0.45, -0.270); g.lineTo(0.45, -0.270); g.stroke();
        g.restore();
      } else if (mark === 'shellSpiral') {
        chibiSwirl(g, rec.shellX ?? 0.34, rec.shellY ?? 0.08, 0.03, rec.shellSize ?? 0.16, 1.35, rgba(rec.shellColor || '#b88a5a', 0.82), 0.028);
      } else if (mark === 'segments') {
        g.save(); g.strokeStyle = rgba(rec.segmentColor || darken(p[2], 0.25), 0.35); g.lineWidth = 0.022;
        for (const y of [-0.30, -0.18, -0.06, 0.06, 0.18, 0.30]) { g.beginPath(); g.moveTo(-0.42, y); g.quadraticCurveTo(0, y + 0.08, 0.42, y); g.stroke(); }
        g.restore();
      } else if (mark === 'butterflyWings') {
        for (const side of [-1, 1]) {
          chibiSoftEllipse(g, side * 0.55, -0.020, 0.250, 0.330, rec.wingColor1 || lighten(p[1], 0.12));
          chibiSoftEllipse(g, side * 0.48, 0.205, 0.150, 0.165, rec.wingColor2 || p[2]);
        }
      } else if (mark === 'eyePatches') {
        for (const side of [-1, 1]) chibiSoftEllipse(g, side * 0.205, -0.055, 0.125, 0.155, rgba(rec.patchColor || '#7d6249', 0.55));
      } else if (mark === 'pores') {
        chibiScatter(g, 23, 44, -0.46, 0.46, -0.38, 0.42, rgba(rec.poreColor || darken(p[2], 0.20), rec.poreAlpha || 0.28), 0.004, 0.010, 1.0);
      } else if (mark === 'grid') {
        g.save(); g.strokeStyle = rgba(rec.gridColor || darken(p[2], 0.12), rec.gridAlpha || 0.35); g.lineWidth = 0.012;
        for (let x = -0.72; x <= 0.72; x += 0.16) { g.beginPath(); g.moveTo(x, -0.62); g.lineTo(x + 0.36, 0.55); g.stroke(); g.beginPath(); g.moveTo(x, -0.62); g.lineTo(x - 0.36, 0.55); g.stroke(); }
        g.restore();
      } else if (mark === 'rindStripes') {
        g.save(); g.strokeStyle = rgba(rec.stripeColor || '#376f3f', 0.55); g.lineWidth = 0.048; g.lineCap = 'round';
        for (const [x1, y1, x2, y2] of [[-0.40, -0.20, 0.40, -0.15], [-0.44, -0.06, 0.44, -0.01], [-0.36, -0.33, 0.36, -0.28]]) {
          g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(0, y1 - 0.05, x2, y2); g.stroke();
        }
        g.restore();
      } else if (mark === 'seeds') {
        chibiScatter(g, 29, 16, -0.43, 0.43, -0.31, 0.36, rgba(rec.seedColor || '#4a3524', 0.58), 0.011, 0.021, 1.1);
      } else if (mark === 'berryBumps') {
        chibiScatter(g, 61, 34, -0.44, 0.44, -0.33, 0.36, rgba(rec.berryColor || p[2], 0.48), 0.018, 0.030, 1.05);
        chibiScatter(g, 67, 30, -0.44, 0.44, -0.33, 0.36, 'rgba(255,255,255,.20)', 0.005, 0.010, 1.05);
      } else if (mark === 'fuzz') {
        chibiScatter(g, 73, 54, -0.46, 0.46, -0.38, 0.42, 'rgba(255,252,244,.28)', 0.003, 0.009, 1.0);
      } else if (mark === 'ridges') {
        g.save(); g.strokeStyle = rgba(rec.ridgeColor || darken(p[2], 0.18), 0.30); g.lineWidth = 0.018; g.lineCap = 'round';
        for (const x of [-0.30, -0.15, 0, 0.15, 0.30]) { g.beginPath(); g.moveTo(x, -0.46); g.quadraticCurveTo(x * 1.35, 0, x, 0.46); g.stroke(); }
        g.restore();
      } else if (mark === 'kernelGrid') {
        const col = rec.kernelColor || lighten(p[1], 0.16);
        for (let row = 0; row < 7; row++) for (let c = 0; c < 7; c++) {
          const x = -0.36 + c * 0.12 + (row % 2) * 0.06, y = -0.38 + row * 0.13;
          if (x > 0.46) continue;
          chibiSoftEllipse(g, x, y, 0.040, 0.032, col);
          chibiSoftEllipse(g, x, y, 0.018, 0.014, 'rgba(255,255,255,.22)');
        }
      } else if (mark === 'holes') {
        for (const [x, y] of [[0, -0.08], [-0.17, -0.14], [0.17, -0.14], [-0.20, 0.11], [0.20, 0.11], [0, 0.26]]) {
          chibiSoftEllipse(g, x, y, 0.070, 0.060, rec.holeColor || 'rgba(224,210,180,.85)');
          chibiSoftEllipse(g, x, y, 0.040, 0.034, rec.holeInner || 'rgba(176,156,122,.7)');
        }
      } else if (mark === 'leafLayers') {
        chibiSoftEllipse(g, 0, 0.26, 0.40, 0.24, rec.leafLightColor || 'rgba(238,246,212,.55)');
        chibiSoftEllipse(g, 0, -0.32, 0.42, 0.17, rec.leafLightColor || 'rgba(238,246,212,.45)');
      } else if (mark === 'rootLines') {
        g.save(); g.strokeStyle = rgba(rec.rootColor || darken(p[2], 0.20), 0.28); g.lineWidth = 0.018; g.lineCap = 'round';
        for (const y of [-0.28, -0.14, 0.00, 0.14, 0.28]) { g.beginPath(); g.moveTo(-0.36, y); g.quadraticCurveTo(0, y + 0.06, 0.36, y); g.stroke(); }
        g.restore();
      } else if (mark === 'frosting') {
        const fc = rec.frostingColor || 'rgba(255,249,242,.92)';
        chibiSoftEllipse(g, 0, -0.220, 0.44, 0.190, fc);
        for (let i = 0; i < 5; i++) chibiSoftEllipse(g, -0.28 + i * 0.14, -0.065 + (i % 2) * 0.025, 0.055, 0.085, fc);
      } else if (mark === 'sprinkles') {
        let s = 911;
        const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
        const colors = rec.sprinkleColors || ['#f28c9b', '#f6d35f', '#8cc9e8', '#a7d17d', '#c5a3e6'];
        for (let i = 0; i < 26; i++) {
          const x = -0.38 + rand() * 0.76, y = -0.34 + rand() * 0.64, r = 0.012 + rand() * 0.010, a = rand() * Math.PI;
          g.save(); g.translate(x, y); g.rotate(a);
          g.fillStyle = colors[i % colors.length];
          g.beginPath(); g.ellipse(0, 0, r * 2.4, r, 0, 0, Math.PI * 2); g.fill();
          g.restore();
        }
      } else if (mark === 'spiral') {
        chibiSwirl(g, 0, 0.020, 0.080, 0.420, 1.15, rec.spiralColor || 'rgba(255,246,235,.45)', 0.035);
      } else if (mark === 'crust') {
        chibiSoftEllipse(g, 0, 0.340, 0.45, 0.150, rec.crustColor || 'rgba(190,140,80,.45)');
      } else if (mark === 'stick') {
        g.save(); g.fillStyle = rec.stickColor || '#e2c18c'; g.strokeStyle = 'rgba(120,90,50,.25)'; g.lineWidth = 0.012;
        g.beginPath(); g.roundRect(-0.045, 0.320, 0.090, 0.680, 0.040); g.fill(); g.stroke(); g.restore();
      } else if (mark === 'cone') {
        g.fillStyle = rec.coneColor || '#dfb37a';
        g.beginPath(); g.moveTo(-0.28, 0.120); g.lineTo(0.28, 0.120); g.lineTo(0, 0.900); g.closePath(); g.fill();
        g.save(); g.strokeStyle = 'rgba(115,75,35,.30)'; g.lineWidth = 0.012;
        for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(-0.28 + i * 0.14, 0.120); g.lineTo(0, 0.900); g.stroke(); }
        for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(0.28 - i * 0.14, 0.120); g.lineTo(0, 0.900); g.stroke(); }
        g.restore();
      } else if (mark === 'cup') {
        g.save(); const cc = rec.cupColor || 'rgba(255,250,242,.90)';
        g.fillStyle = cc; g.beginPath(); g.moveTo(-0.36, 0.200); g.lineTo(0.36, 0.200); g.lineTo(0.28, 0.740); g.lineTo(-0.28, 0.740); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(130,100,70,.25)'; g.lineWidth = 0.018; g.beginPath(); g.moveTo(-0.39, 0.200); g.lineTo(0.39, 0.200); g.stroke();
        g.restore();
      } else if (mark === 'layers') {
        const c1 = rec.layerColor1 || 'rgba(255,247,235,.78)', c2 = rec.layerColor2 || 'rgba(170,115,70,.54)';
        for (const [y, c] of [[-0.280, c1], [-0.130, c2], [0.020, c1], [0.170, c2]]) chibiSoftEllipse(g, 0, y, 0.44, 0.065, c);
      } else if (mark === 'cocoa') {
        chibiScatter(g, 47, 36, -0.44, 0.44, -0.36, 0.40, rec.cocoaColor || 'rgba(75,45,25,.38)', 0.006, 0.015, 1.0);
      } else if (mark === 'stamp') {
        g.save(); g.strokeStyle = rec.stampColor || 'rgba(120,80,40,.50)'; g.lineWidth = 0.025;
        g.beginPath(); g.roundRect(-0.30, -0.30, 0.60, 0.60, 0.08); g.stroke();
        g.beginPath(); g.arc(0, 0, 0.21, 0, Math.PI * 2); g.stroke();
        g.restore();
      } else if (mark === 'rice') {
        chibiScatter(g, 37, 58, -0.44, 0.44, -0.36, 0.40, rec.riceColor || 'rgba(255,253,244,.42)', 0.004, 0.010, 0.55);
      } else if (mark === 'nori') {
        g.save(); g.fillStyle = rec.noriColor || 'rgba(32,53,38,.88)';
        g.beginPath(); g.roundRect(-0.16, 0.320, 0.32, 0.220, 0.035); g.fill(); g.restore();
      } else if (mark === 'noodles') {
        g.save(); g.strokeStyle = rec.noodleColor || 'rgba(198,150,75,.60)'; g.lineWidth = 0.024; g.lineCap = 'round';
        for (const y of [-0.28, -0.16, -0.04, 0.08]) { g.beginPath(); g.moveTo(-0.36, y); g.bezierCurveTo(-0.20, y - 0.06, -0.06, y + 0.06, 0.08, y); g.bezierCurveTo(0.18, y - 0.05, 0.26, y + 0.05, 0.36, y); g.stroke(); }
        g.restore();
      } else if (mark === 'boba') {
        chibiScatter(g, 43, 18, -0.34, 0.34, 0.18, 0.44, rec.bobaColor || 'rgba(48,32,25,.88)', 0.024, 0.038, 1.0);
      } else if (mark === 'ketchup') {
        g.save(); g.strokeStyle = rec.ketchupColor || 'rgba(204,43,33,.88)'; g.lineWidth = 0.036; g.lineCap = 'round';
        g.beginPath(); g.moveTo(-0.22, 0.24); g.quadraticCurveTo(-0.12, 0.18, -0.02, 0.24); g.quadraticCurveTo(0.10, 0.30, 0.22, 0.22); g.stroke();
        g.restore();
      } else if (mark === 'centerDisk') {
        chibiSoftEllipse(g, rec.diskX ?? 0, rec.diskY ?? -0.020, rec.diskRX ?? 0.36, rec.diskRY ?? 0.32, rec.centerColor || 'rgba(138,90,47,.82)');
      } else if (mark === 'visor') {
        chibiSoftEllipse(g, 0, -0.060, 0.44, 0.140, rec.visorColor || 'rgba(30,40,55,.82)');
      } else if (mark === 'clock') {
        g.save(); g.strokeStyle = rec.clockColor || 'rgba(90,75,65,.55)'; g.lineWidth = 0.024;
        g.beginPath(); g.arc(0, 0, 0.38, 0, Math.PI * 2); g.stroke();
        for (let i = 0; i < 12; i++) {
          const a = i * Math.PI / 6;
          g.beginPath(); g.moveTo(Math.cos(a) * 0.34, Math.sin(a) * 0.34); g.lineTo(Math.cos(a) * 0.29, Math.sin(a) * 0.29); g.stroke();
        }
        g.lineWidth = 0.030; g.beginPath(); g.moveTo(0, 0); g.lineTo(0.00, -0.24); g.stroke();
        g.beginPath(); g.moveTo(0, 0); g.lineTo(-0.18, 0.08); g.stroke();
        g.restore();
      } else if (mark === 'lens') {
        g.save(); g.strokeStyle = rec.lensColor || '#3f4a55'; g.lineWidth = 0.060;
        g.beginPath(); g.arc(0, 0, 0.40, 0, Math.PI * 2); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 0.018;
        g.beginPath(); g.arc(-0.04, 0.04, 0.31, 0, Math.PI * 2); g.stroke();
        g.restore();
      } else if (mark === 'buttons') {
        const cols = rec.buttonColors || ['#f27b8d', '#7da8e8', '#f4cb5a'];
        for (const [x, y, c] of [[-0.30, 0.18, cols[0]], [0.30, 0.18, cols[1]], [-0.12, 0.30, cols[2]], [0.12, 0.30, cols[0]]]) {
          chibiSoftEllipse(g, x, y, 0.060, 0.060, c);
          chibiSoftEllipse(g, x - 0.015, y - 0.018, 0.015, 0.013, 'rgba(255,255,255,.38)');
        }
      } else if (mark === 'pages') {
        g.save(); g.strokeStyle = rec.pageColor || 'rgba(255,249,236,.8)'; g.lineWidth = 0.024; g.lineCap = 'round';
        for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0.26, -0.12 + i * 0.08); g.lineTo(0.46, -0.14 + i * 0.08); g.stroke(); }
        g.fillStyle = rec.coverColor || 'rgba(112,144,195,.22)'; g.beginPath(); g.roundRect(-0.46, -0.40, 0.80, 0.82, 0.055); g.fill();
        g.restore();
      } else if (mark === 'woodTip') {
        const tc = rec.woodColor || '#d8aa6d';
        g.fillStyle = tc; g.beginPath(); g.moveTo(-0.15, 0.38); g.lineTo(0.15, 0.38); g.lineTo(0, 0.80); g.closePath(); g.fill();
        g.fillStyle = rec.leadColor || '#4b3d37'; g.beginPath(); g.moveTo(-0.055, 0.72); g.lineTo(0.055, 0.72); g.lineTo(0, 0.86); g.closePath(); g.fill();
      } else if (mark === 'wax') {
        const wc = rec.waxColor || 'rgba(255,250,240,.85)';
        for (const [x, h] of [[-0.28, 0.10], [-0.14, 0.14], [0.02, 0.12], [0.16, 0.09], [0.30, 0.11]]) {
          chibiSoftEllipse(g, x, -0.32 + h * 0.5, 0.075, h, wc);
        }
      } else if (mark === 'ribbon') {
        const rc = rec.ribbonColor || 'rgba(236,142,164,.92)';
        g.save(); g.fillStyle = rc; g.fillRect(-0.070, -0.42, 0.140, 0.90); g.fillRect(-0.49, -0.06, 0.98, 0.120); g.restore();
      } else if (mark === 'string') {
        g.save(); g.strokeStyle = rec.stringColor || 'rgba(120,90,70,.6)'; g.lineWidth = 0.020; g.lineCap = 'round';
        g.beginPath(); g.moveTo(0, 0.38); g.bezierCurveTo(0.05, 0.55, -0.08, 0.66, 0.00, 0.86); g.stroke();
        g.restore();
      } else if (mark === 'handle') {
        g.save(); g.strokeStyle = rec.handleColor || '#e8d6bd'; g.lineWidth = 0.060; g.beginPath(); g.arc(0.40, 0.02, 0.18, -1.1, 1.1); g.stroke(); g.restore();
      } else if (mark === 'darkCap') {
        chibiSoftEllipse(g, 0, -0.245, 0.43, 0.22, rgba(rec.capColor || ink, 0.84));
      } else if (mark === 'spikes') {
        g.fillStyle = rgba(rec.spikeColor || ink, 0.78);
        for (const [x, y, s, rot] of [[-0.32, -0.21, 0.075, -0.35], [-0.16, -0.28, 0.085, -0.15], [0, -0.31, 0.09, 0],
          [0.16, -0.28, 0.085, 0.15], [0.32, -0.21, 0.075, 0.35], [-0.44, -0.06, 0.065, -0.9], [0.44, -0.06, 0.065, 0.9]]) {
          g.save(); g.translate(x, y); g.rotate(rot);
          g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.66, s * 0.56); g.lineTo(-s * 0.66, s * 0.56); g.closePath(); g.fill(); g.restore();
        }
      }
    }
  }

  function drawPetTop(g, rec, p) {
    if (!rec.top) return;
    g.save(); g.translate(0, 0.050);
    const strongTop = (fallback) => {
      const c = rec.topColor || fallback;
      return lum(c) > 0.72 ? darken(c, 0.18) : c;
    };
    for (const item of (Array.isArray(rec.top) ? rec.top : [rec.top])) {
      if (item === 'leaf') chibiLeaf(g, 0, -0.36, 0.11, strongTop('#6ba34f'));
      else if (item === 'flower') {
        const col = strongTop('#f4c3cc');
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2 - 0.4;
          chibiSoftEllipse(g, Math.cos(a) * 0.10, -0.39 + Math.sin(a) * 0.09, 0.075, 0.070, col);
        }
        chibiSoftEllipse(g, 0, -0.39, 0.045, 0.045, 'rgba(255,231,164,.95)');
      } else if (item === 'bow') {
        const col = strongTop('#e87583');
        chibiSoftEllipse(g, -0.10, -0.40, 0.085, 0.060, col);
        chibiSoftEllipse(g, 0.10, -0.40, 0.085, 0.060, col);
        chibiSoftEllipse(g, 0, -0.40, 0.038, 0.045, lighten(col, 0.18));
      } else if (item === 'sprout') {
        g.strokeStyle = rec.stemColor || '#7c9b4d'; g.lineWidth = 0.024; g.lineCap = 'round';
        g.beginPath(); g.moveTo(0, -0.36); g.lineTo(0, -0.48); g.stroke();
        chibiLeaf(g, 0, -0.48, 0.095, rec.leafColor || '#77a95a');
      } else if (item === 'cherry') {
        chibiCherry(g, 0, -0.39, 0.115);
      } else if (item === 'strawberry') {
        chibiStrawberry(g, 0, -0.36, 0.115);
      } else if (item === 'star') {
        const col = strongTop('#f8cd61');
        g.fillStyle = col; g.strokeStyle = 'rgba(255,248,215,.7)'; g.lineWidth = 0.015;
        g.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + i * Math.PI / 5;
          const r = i % 2 === 0 ? 0.105 : 0.045;
          const x = Math.cos(a) * r, y = -0.414 + Math.sin(a) * r;
          if (i) g.lineTo(x, y); else g.moveTo(x, y);
        }
        g.closePath(); g.fill(); g.stroke();
      } else if (item === 'bell') {
        chibiSoftEllipse(g, 0, -0.408, 0.080, 0.088, strongTop('#e9bd55'));
        g.strokeStyle = 'rgba(112,75,26,.35)'; g.lineWidth = 0.014;
        g.beginPath(); g.moveTo(-0.030, -0.398); g.lineTo(0.030, -0.398); g.stroke();
      } else if (item === 'crown') {
        const col = strongTop('#e9bd55');
        g.fillStyle = col;
        g.beginPath();
        g.moveTo(-0.22, -0.34); g.lineTo(-0.24, -0.46); g.lineTo(-0.13, -0.405); g.lineTo(0, -0.49);
        g.lineTo(0.13, -0.405); g.lineTo(0.24, -0.46); g.lineTo(0.22, -0.34); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,255,255,.35)';
        g.beginPath(); g.ellipse(-0.05, -0.395, 0.028, 0.018, -0.3, 0, Math.PI * 2); g.fill();
      } else if (item === 'crest') {
        const col = strongTop('#56a7a2');
        for (const [x, rot, h] of [[-0.11, -0.35, 0.20], [0, 0, 0.25], [0.11, 0.35, 0.20]]) {
          g.save(); g.translate(x, -0.37); g.rotate(rot);
          g.fillStyle = col; g.beginPath(); g.ellipse(0, -h * 0.5, 0.060, h * 0.5, 0, 0, Math.PI * 2); g.fill();
          g.restore();
        }
      } else if (item === 'plates') {
        const col = strongTop('#7f9d56');
        for (const [x, y, s] of [[-0.24, -0.30, 0.075], [-0.08, -0.35, 0.095], [0.08, -0.35, 0.095], [0.24, -0.30, 0.075]]) {
          g.fillStyle = col; g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s * 0.78, y + s * 0.55); g.lineTo(x - s * 0.78, y + s * 0.55); g.closePath(); g.fill();
        }
      } else if (item === 'horns') {
        const col = strongTop('#c9a35f');
        for (const side of [-1, 1]) {
          g.fillStyle = col; g.beginPath(); g.moveTo(side * 0.10, -0.32); g.lineTo(side * 0.30, -0.49); g.lineTo(side * 0.23, -0.26); g.closePath(); g.fill();
        }
      } else if (item === 'ossicones') {
        const col = strongTop('#b5894e');
        for (const side of [-1, 1]) {
          g.strokeStyle = darken(col, 0.08); g.lineWidth = 0.034; g.lineCap = 'round';
          g.beginPath(); g.moveTo(side * 0.15, -0.35); g.lineTo(side * 0.17, -0.44); g.stroke();
          chibiSoftEllipse(g, side * 0.17, -0.46, 0.040, 0.040, col);
        }
      } else if (item === 'antenna') {
        const col = strongTop('#6f6a58');
        for (const side of [-1, 1]) {
          g.strokeStyle = col; g.lineWidth = 0.028; g.lineCap = 'round';
          g.beginPath(); g.moveTo(side * 0.10, -0.36); g.quadraticCurveTo(side * 0.24, -0.42, side * 0.20, -0.52); g.stroke();
          chibiSoftEllipse(g, side * 0.20, -0.53, 0.040, 0.040, lighten(col, 0.15));
        }
      } else if (item === 'stem') {
        const col = strongTop('#7a5a37');
        g.strokeStyle = col; g.lineWidth = 0.032; g.lineCap = 'round';
        g.beginPath(); g.moveTo(0, -0.34); g.lineTo(0, -0.48); g.stroke();
        chibiLeaf(g, 0, -0.48, 0.085, rec.leafColor || '#6d9d4e');
      } else if (item === 'calyx') {
        const col = strongTop('#5f8b4b');
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + (i - 2) * 0.52;
          chibiSoftEllipse(g, Math.cos(a) * 0.13, -0.35 + Math.sin(a) * 0.07, 0.070, 0.030, col);
        }
        chibiSoftEllipse(g, 0, -0.35, 0.030, 0.025, darken(col, 0.18));
      } else if (item === 'crownPineapple') {
        const col = strongTop('#4f8a44');
        for (const [x, rot, h] of [[-0.16, -0.75, 0.22], [-0.08, -0.35, 0.28], [0, 0, 0.32], [0.08, 0.35, 0.28], [0.16, 0.75, 0.22]]) {
          g.save(); g.translate(x, -0.36); g.rotate(rot);
          g.fillStyle = col; g.beginPath(); g.moveTo(-0.045, 0); g.quadraticCurveTo(-0.020, -h * 0.65, 0, -h); g.quadraticCurveTo(0.020, -h * 0.65, 0.045, 0); g.closePath(); g.fill();
          g.restore();
        }
      } else if (item === 'husk') {
        const col = strongTop('#6d9b4d');
        for (const side of [-1, 1]) {
          g.save(); g.translate(side * 0.32, -0.34); g.rotate(side * 0.35);
          chibiSoftEllipse(g, 0, 0, 0.11, 0.16, col);
          g.restore();
        }
      } else if (item === 'tendril') {
        g.strokeStyle = strongTop('#6e9b55'); g.lineWidth = 0.028; g.lineCap = 'round';
        g.beginPath(); g.moveTo(0, -0.34); g.bezierCurveTo(0.10, -0.42, 0.22, -0.44, 0.16, -0.50); g.stroke();
        g.beginPath(); g.arc(0.16, -0.53, 0.045, 0.2, Math.PI * 1.8); g.stroke();
      } else if (item === 'whippedCream') {
        const col = rec.topColor || '#fff8ee';
        chibiSoftEllipse(g, 0, -0.405, 0.17, 0.095, col);
        chibiSoftEllipse(g, -0.055, -0.455, 0.090, 0.085, col);
        chibiSoftEllipse(g, 0.065, -0.455, 0.090, 0.085, col);
        chibiSoftEllipse(g, 0.005, -0.495, 0.060, 0.055, lighten(col, 0.1));
      } else if (item === 'butter') {
        g.fillStyle = rec.topColor || '#f6d76a';
        g.beginPath(); g.roundRect(-0.09, -0.450, 0.18, 0.110, 0.030); g.fill();
        g.fillStyle = 'rgba(255,255,255,.30)';
        g.beginPath(); g.roundRect(-0.06, -0.440, 0.12, 0.035, 0.016); g.fill();
      } else if (item === 'syrup') {
        g.strokeStyle = rec.topColor || '#c88a2e'; g.lineWidth = 0.035; g.lineCap = 'round';
        g.beginPath(); g.moveTo(-0.22, -0.40); g.quadraticCurveTo(-0.08, -0.47, 0.05, -0.40); g.quadraticCurveTo(0.16, -0.34, 0.24, -0.41); g.stroke();
        g.beginPath(); g.moveTo(-0.15, -0.36); g.quadraticCurveTo(0, -0.43, 0.14, -0.36); g.stroke();
      } else if (item === 'berries') {
        const cols = rec.berryColors || ['#7f95dd', '#e45d86', '#c06bce'];
        for (const [x, y, i] of [[-0.10, -0.42, 0], [0.03, -0.46, 1], [0.14, -0.40, 2], [-0.01, -0.37, 0]]) {
          chibiSoftEllipse(g, x, y, 0.062, 0.060, cols[i % cols.length]);
          chibiSoftEllipse(g, x - 0.018, y - 0.020, 0.014, 0.012, 'rgba(255,255,255,.38)');
        }
      } else if (item === 'straw') {
        g.save(); g.translate(0.10, -0.36); g.rotate(-0.24);
        g.fillStyle = rec.topColor || '#ee8e9f'; g.fillRect(-0.020, -0.32, 0.040, 0.38);
        g.fillStyle = 'rgba(255,255,255,.66)'; for (let i = 0; i < 4; i++) g.fillRect(-0.020, -0.29 + i * 0.085, 0.040, 0.045);
        g.restore();
      } else if (item === 'steam') {
        g.strokeStyle = rec.topColor || 'rgba(255,255,255,.65)'; g.lineWidth = 0.028; g.lineCap = 'round';
        for (const x of [-0.12, 0.0, 0.12]) {
          g.beginPath(); g.moveTo(x, -0.36); g.bezierCurveTo(x - 0.06, -0.43, x + 0.06, -0.48, x, -0.55); g.stroke();
        }
      } else if (item === 'pleat') {
        const col = rec.topColor || '#f3dfbd';
        chibiSoftEllipse(g, 0, -0.415, 0.18, 0.080, col);
        chibiSoftEllipse(g, -0.08, -0.455, 0.065, 0.060, lighten(col, 0.12));
        chibiSoftEllipse(g, 0.08, -0.455, 0.065, 0.060, lighten(col, 0.12));
        chibiSoftEllipse(g, 0, -0.485, 0.040, 0.045, lighten(col, 0.18));
      } else if (item === 'egg') {
        chibiSoftEllipse(g, 0, -0.415, 0.20, 0.115, '#fffaf0');
        chibiSoftEllipse(g, 0.015, -0.425, 0.082, 0.082, rec.topColor || '#f4c841');
        chibiSoftEllipse(g, 0.000, -0.438, 0.025, 0.022, 'rgba(255,255,255,.38)');
      } else if (item === 'nori') {
        g.save(); g.fillStyle = rec.topColor || '#203426';
        g.beginPath(); g.roundRect(-0.17, -0.52, 0.34, 0.22, 0.025); g.fill();
        g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 0.012;
        g.beginPath(); g.moveTo(-0.10, -0.49); g.lineTo(0.10, -0.49); g.stroke();
        g.restore();
      } else if (item === 'fries') {
        const col = rec.topColor || '#f4d64d';
        g.save();
        g.fillStyle = col;
        for (const [x, h, rot] of [[-0.10, 0.20, -0.18], [-0.03, 0.25, -0.06], [0.04, 0.23, 0.04], [0.11, 0.19, 0.18]]) {
          g.save(); g.translate(x, -0.33); g.rotate(rot); g.fillRect(-0.025, -h, 0.05, h); g.restore();
        }
        g.fillStyle = rec.boxColor || '#d84a3f'; g.beginPath(); g.roundRect(-0.18, -0.35, 0.36, 0.14, 0.025); g.fill();
        g.restore();
      } else if (item === 'fishSlice') {
        chibiSoftEllipse(g, 0, -0.405, 0.22, 0.095, rec.topColor || '#f58f7d');
        for (const x of [-0.10, 0.02, 0.14]) {
          g.strokeStyle = 'rgba(255,244,225,.6)'; g.lineWidth = 0.018; g.lineCap = 'round';
          g.beginPath(); g.moveTo(x, -0.45); g.quadraticCurveTo(x + 0.03, -0.40, x, -0.35); g.stroke();
        }
      } else if (item === 'lemonSlice') {
        g.fillStyle = rec.topColor || '#f5d64e'; g.strokeStyle = '#fff3bd'; g.lineWidth = 0.018;
        g.beginPath(); g.arc(0, -0.405, 0.13, 0, Math.PI * 2); g.fill(); g.stroke();
        g.strokeStyle = 'rgba(255,252,225,.8)'; g.lineWidth = 0.012;
        for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.beginPath(); g.moveTo(0, -0.405); g.lineTo(Math.cos(a) * 0.11, -0.405 + Math.sin(a) * 0.11); g.stroke(); }
      } else if (item === 'shrimpTail') {
        const col = rec.topColor || '#ef8e51';
        for (const side of [-1, 1]) {
          g.save(); g.translate(side * 0.08, -0.43); g.rotate(side * 0.5);
          g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, 0.065, 0.11, 0, 0, Math.PI * 2); g.fill(); g.restore();
        }
      } else if (item === 'antlers') {
        const col = strongTop('#8a6848');
        g.save(); g.strokeStyle = col; g.lineWidth = 0.034; g.lineCap = 'round'; g.lineJoin = 'round';
        for (const side of [-1, 1]) {
          g.beginPath(); g.moveTo(side * 0.10, -0.36); g.quadraticCurveTo(side * 0.24, -0.42, side * 0.20, -0.56); g.stroke();
          g.beginPath(); g.moveTo(side * 0.17, -0.46); g.lineTo(side * 0.30, -0.51); g.stroke();
          g.beginPath(); g.moveTo(side * 0.14, -0.40); g.lineTo(side * 0.05, -0.49); g.stroke();
        }
        g.restore();
      } else if (item === 'halo') {
        const col = strongTop('#e9c65a');
        g.save(); g.strokeStyle = col; g.lineWidth = 0.036;
        g.beginPath(); g.ellipse(0, -0.500, 0.220, 0.065, 0, 0, Math.PI * 2); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 0.016;
        g.beginPath(); g.ellipse(0, -0.500, 0.165, 0.045, 0, 0, Math.PI * 2); g.stroke();
        g.restore();
      } else if (item === 'unicornHorn') {
        const col = strongTop('#f2d58c');
        g.save(); g.fillStyle = col; g.strokeStyle = 'rgba(170,130,60,.35)'; g.lineWidth = 0.018;
        g.beginPath(); g.moveTo(-0.070, -0.350); g.quadraticCurveTo(-0.020, -0.500, 0.000, -0.590); g.quadraticCurveTo(0.020, -0.500, 0.070, -0.350); g.closePath(); g.fill(); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 0.012;
        for (let i = 1; i < 4; i++) { const y = -0.38 - i * 0.045; g.beginPath(); g.moveTo(-0.045, y); g.quadraticCurveTo(0, y - 0.015, 0.045, y); g.stroke(); }
        g.restore();
      } else if (item === 'wizardHat') {
        const col = rec.topColor || '#5d4b9b';
        g.save(); g.fillStyle = col;
        g.beginPath(); g.moveTo(-0.245, -0.355); g.quadraticCurveTo(-0.110, -0.560, 0.020, -0.670); g.quadraticCurveTo(0.130, -0.540, 0.245, -0.355); g.closePath(); g.fill();
        g.beginPath(); g.ellipse(0, -0.355, 0.300, 0.072, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#f4cf5f'; g.beginPath(); g.moveTo(0.020, -0.620); g.lineTo(0.070, -0.555); g.lineTo(0.020, -0.490); g.lineTo(-0.030, -0.555); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 0.018;
        g.beginPath(); g.moveTo(-0.16, -0.44); g.quadraticCurveTo(-0.05, -0.54, 0.02, -0.61); g.stroke();
        g.restore();
      } else if (item === 'shell') {
        const col = rec.topColor || '#f0c1b1';
        g.save();
        for (let i = -2; i <= 2; i++) {
          g.save(); g.translate(0, -0.365); g.rotate(i * 0.30);
          g.fillStyle = col; g.beginPath(); g.ellipse(0, -0.10, 0.055, 0.13, 0, 0, Math.PI * 2); g.fill();
          g.strokeStyle = 'rgba(255,255,255,.32)'; g.lineWidth = 0.012; g.beginPath(); g.moveTo(0, -0.01); g.lineTo(0, -0.21); g.stroke();
          g.restore();
        }
        g.fillStyle = strongTop(col); g.beginPath(); g.arc(0, -0.345, 0.060, 0, Math.PI * 2); g.fill();
        g.restore();
      } else if (item === 'alarmBells') {
        const col = strongTop('#edc257');
        for (const side of [-1, 1]) {
          chibiSoftEllipse(g, side * 0.27, -0.430, 0.095, 0.085, col);
          chibiSoftEllipse(g, side * 0.27, -0.470, 0.045, 0.040, lighten(col, 0.15));
          g.strokeStyle = 'rgba(110,75,30,.35)'; g.lineWidth = 0.014; g.beginPath(); g.moveTo(side * 0.24, -0.430); g.lineTo(side * 0.30, -0.430); g.stroke();
        }
      } else if (item === 'flame') {
        const col = rec.topColor || '#f2a33a';
        g.fillStyle = col; g.beginPath(); g.moveTo(0, -0.660); g.quadraticCurveTo(0.105, -0.490, 0.030, -0.360); g.quadraticCurveTo(-0.010, -0.320, -0.045, -0.390); g.quadraticCurveTo(-0.125, -0.510, 0, -0.660); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,239,150,.88)'; g.beginPath(); g.moveTo(0, -0.570); g.quadraticCurveTo(0.055, -0.480, 0.015, -0.400); g.quadraticCurveTo(-0.025, -0.420, -0.035, -0.460); g.quadraticCurveTo(-0.070, -0.520, 0, -0.570); g.closePath(); g.fill();
      }
    }
    g.restore();
  }

  function buildCore(rec, p) {
    let style = rec.fill;
    if (!style) {
      if (rec.family === 'fruit') style = 'fruit';
      else if (rec.family === 'veg') style = 'veg';
      else if (rec.family === 'plant') style = 'matcha';
      else if (rec.family === 'fantasy') style = 'jelly';
      else if (rec.family === 'object') style = 'cream';
      else style = /奶糖/.test(rec.name) ? 'milk' : /曲奇/.test(rec.name) ? 'cookie' : /麻薯/.test(rec.name) ? 'mochi' : /软糖|果冻/.test(rec.name) ? 'jelly' : 'cream';
    }
    let f = FILL[style] || FILL.cream;
    if (style === 'fruit') f = { top: lighten(p[1], 0.36), mid: lighten(p[1], 0.18), bottom: p[1], speck: 'rgba(255,255,255,.38)', swirl: 'rgba(255,255,255,.30)' };
    if (style === 'veg') f = { top: '#fffaf0', mid: '#f6e7c8', bottom: '#e6cfa3', speck: 'rgba(120,146,70,.22)', swirl: 'rgba(255,253,247,.35)' };
    if (style === 'jelly') f = { top: lighten(p[0], 0.25), mid: lighten(p[1], 0.12), bottom: p[2], speck: 'rgba(255,255,255,.55)', swirl: 'rgba(255,255,255,.34)' };
    if (rec.fillColors) f = { ...f, ...rec.fillColors };
    const darkFill = lum(f.mid) < 0.46;
    const face = darkFill
      ? { eyeStyle: 'happy', eyeColor: '#fff4df', nose: '#ffe8ce', mouthColor: '#ffe8ce', blush: 'rgba(255,176,170,.34)' }
      : { eyeStyle: 'happy', eyeColor: '#4b3028', nose: '#5a3a2d', mouthColor: '#5a3a2d', blush: 'rgba(232,128,130,.45)' };
    const seed = rec.seed || [...rec.id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);
    return chibiFillingCore({
      top: f.top, mid: f.mid, bottom: f.bottom,
      swirls: [[0, 0.02, 0.05, 0.42, 1.14, f.swirl, 0.030]],
      specks: [[seed, 24, -0.5, 0.5, -0.28, 0.38, f.speck, 0.009, 0.020, 1.15]],
      halo: [-0.015, 0.26, 0.22, 'rgba(255,252,246,.24)'],
      face
    });
  }

  function buildPet(rec) {
    const p = paletteOf(rec);
    const finishName = rec.finish || (rec.family === 'fruit' ? 'gloss' : rec.family === 'fantasy' || rec.family === 'dessert' ? 'gloss' : 'satin');
    const finish = FINISH[finishName] || FINISH.satin;
    const edge = rgb01(lighten(p[0], 0.16));
    const bg = backgroundOf(rec, p);
    const pack = rec.pack || 'wrap';
    const toy = chibiBuildToy({
      name: rec.name, label: rec.label || rec.name, background: bg,
      help: rec.help || `按住这只${rec.name}，蜡壳会裂成多边形小块，可以接着捏里面的软芯。`,
      category: rec.category, tags: rec.tags || rec.key,
      bag: pack !== 'bare', twistWrap: pack === 'wrap',
      shape: shapeOf(rec),
      top: p[0], mid: p[1], bottom: p[2],
      fieldGradient(g, W, H) {
        const earList = Array.isArray(rec.ears) ? rec.ears : rec.ears ? [rec.ears] : [];
        if (rec.earColor) {
          for (const ear of earList) for (const [x, y, z] of (EAR_INNER[ear] || [])) chibiPaintDirection(g, W, H, [x, y, z], 0.078, 0.078, rec.earColor);
        }
        if (rec.earInner !== false) {
          for (const ear of earList) if (EAR_INNER[ear]) for (const [x, y, z, rx, ry] of EAR_INNER[ear]) chibiPaintDirection(g, W, H, [x, y, z], rx, ry, rec.earInnerColor || '#efb4bb');
        }
      },
      front(g) {
        drawPetMarks(g, rec, p);
        drawPetTop(g, rec, p);
        drawPetFace(g, rec, p);
      },
      displayScale: rec.displayScale ?? 0.88,
      shell: { thickness: 0.029, ...finish, edge, edgeAmt: 0.45, speck: finish.speck, grain: finish.grain },
      core: FILL[rec.fill || 'cream'] ? (FILL[rec.fill || 'cream'].mid) : (FILL.milk.mid),
      coreSheen: lighten(p[0], 0.35), coreSpeck: 0.035,
      drawCore: buildCore(rec, p),
      chip: [p[2], lighten(p[0], 0.10)], crumb: [p[2], lighten(p[0], 0.32)]
    });
    return toy;
  }

  const BUILDERS = { pet: buildPet, animal: buildPet, fruit: buildPet, veg: buildPet, dessert: buildPet, food: buildPet, plant: buildPet, fantasy: buildPet, object: buildPet };
  const generated = {};
  for (const rec of QLIB) {
    const builder = BUILDERS[rec.family];
    if (!builder || generated[rec.id] || chibiCatalog[rec.id]) continue;
    generated[rec.id] = builder(rec);
  }
  Object.assign(chibiCatalog, generated);
})();
