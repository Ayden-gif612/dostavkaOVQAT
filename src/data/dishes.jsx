export const dishes = [
  {
    id: 1, category: 'Refeições',
    name: 'Salada Ravanello',
    description: 'Rabanetes, folhas verdes e molho especial com parmesão. Uma opção refrescante.',
    price: 49.97,
    tags: ['Alface', 'Tomate', 'Rabanete', 'Cenoura', 'Azeite'],
    emoji: '🥗', color: '#1a3a2a'
  },
  {
    id: 2, category: 'Refeições',
    name: 'Spaguetti Gambe',
    description: 'Macarrão al dente com camarões e pesto.',
    price: 79.97,
    tags: ['Macarrão', 'Camarão', 'Pesto', 'Queijo'],
    emoji: '🍝', color: '#3a1a0a'
  },
  {
    id: 3, category: 'Refeições',
    name: 'Torradas de Parma',
    description: 'Presunto de parma e ricota em um pão com fermentação natural.',
    price: 25.97,
    tags: ['Pão', 'Parma', 'Ricota', 'Ervas'],
    emoji: '🥪', color: '#2a2a0a'
  },
  {
    id: 4, category: 'Refeições',
    name: 'Massa ao Forno',
    description: 'Massa gratinada com molho bechamel e queijo derretido.',
    price: 55.97,
    tags: ['Massa', 'Bechamel', 'Queijo'],
    emoji: '🫕', color: '#2a1a0a'
  },
  {
    id: 5, category: 'Sobremesas',
    name: 'Prugna Pie',
    description: 'Torta de ameixas com calda especial e sorvete de baunilha.',
    price: 79.97,
    tags: ['Ameixa', 'Torta', 'Sorvete'],
    emoji: '🫐', color: '#1a0a2a'
  },
  {
    id: 6, category: 'Sobremesas',
    name: 'Peachy pastrie',
    description: 'Folhado recheado de pêssego com folhas de hortelã.',
    price: 32.97,
    tags: ['Pêssego', 'Folhado', 'Hortelã'],
    emoji: '🍑', color: '#3a1a0a'
  },
  {
    id: 7, category: 'Sobremesas',
    name: 'Macarons',
    description: 'Par de macarons de pistache, manteiga, choux e açúcar.',
    price: 79.97,
    tags: ['Pistache', 'Manteiga', 'Açúcar'],
    emoji: '🍬', color: '#2a0a2a'
  },
  {
    id: 8, category: 'Sobremesas',
    name: 'Bolo Red Velvet',
    description: 'Bolo úmido de chocolate com cobertura de cream cheese.',
    price: 49.97,
    tags: ['Chocolate', 'Cream Cheese', 'Baunilha'],
    emoji: '🎂', color: '#3a0a0a'
  },
  {
    id: 9, category: 'Bebidas',
    name: 'Espresso',
    description: 'Café espresso curto com crema dourada e aroma intenso.',
    price: 15.97,
    tags: ['Café', 'Espresso', 'Curto'],
    emoji: '☕', color: '#1a0a0a'
  },
  {
    id: 10, category: 'Bebidas',
    name: 'Suco de maracujá',
    description: 'Suco de maracujá gelado, cremoso e adoçado.',
    price: 13.97,
    tags: ['Maracujá', 'Gelo', 'Açúcar'],
    emoji: '🧃', color: '#2a2a0a'
  },
  {
    id: 11, category: 'Bebidas',
    name: "Tè d'autunno",
    description: 'Chá de anis, canela e limão. Sente o outono italiano.',
    price: 19.97,
    tags: ['Chá', 'Canela', 'Limão', 'Anis'],
    emoji: '🍵', color: '#0a1a0a'
  },
  {
    id: 12, category: 'Bebidas',
    name: 'Pomo Fizz',
    description: 'Drink refrescante de maçã com água com gás e hortelã.',
    price: 16.97,
    tags: ['Maçã', 'Gás', 'Hortelã'],
    emoji: '🍎', color: '#1a2a0a'
  },
]

export const categories = ['Refeições', 'Sobremesas', 'Bebidas']

export function formatPrice(value) {
  return `R$ ${value.toFixed(2).replace('.', ',')}`
}