import { Product, InstagramPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Salame Artesanal Zacaria',
    description: 'Sabor autêntico da Serra Gaúcha, maturado lentamente com temperos secretos da família.',
    price: 'R$ 45,90',
    image: 'https://picsum.photos/seed/salami1/600/600',
    category: 'Salami'
  },
  {
    id: '2',
    name: 'Linguiça Colonial Zacaria',
    description: 'Produzida com carnes selecionadas e defumação natural em lenha de frutíferas.',
    price: 'R$ 38,50',
    image: 'https://picsum.photos/seed/sausage1/600/600',
    category: 'Linguiça'
  },
  {
    id: '3',
    name: 'Copa Colonial',
    description: 'Corte nobre suíno, temperado e curado artesanalmente para um sabor inigualável.',
    price: 'R$ 52,00',
    image: 'https://picsum.photos/seed/copa/600/600',
    category: 'Copa'
  },
  {
    id: '4',
    name: 'Lombo Defumado',
    description: 'Lombo suíno extra macio, defumado com maestria para realçar a suculência.',
    price: 'R$ 48,90',
    image: 'https://picsum.photos/seed/lombo/600/600',
    category: 'Defumados'
  },
  {
    id: '5',
    name: 'Kit Colonial Degustação',
    description: 'Uma seleção especial dos nossos melhores produtos para uma experiência completa.',
    price: 'R$ 149,00',
    image: 'https://picsum.photos/seed/kit/600/600',
    category: 'Kits'
  }
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  { id: '1', imageUrl: 'https://picsum.photos/seed/ig1/400/400', link: 'https://instagram.com/linguicariazacaria8' },
  { id: '2', imageUrl: 'https://picsum.photos/seed/ig2/400/400', link: 'https://instagram.com/linguicariazacaria8' },
  { id: '3', imageUrl: 'https://picsum.photos/seed/ig3/400/400', link: 'https://instagram.com/linguicariazacaria8' },
  { id: '4', imageUrl: 'https://picsum.photos/seed/ig4/400/400', link: 'https://instagram.com/linguicariazacaria8' },
];
