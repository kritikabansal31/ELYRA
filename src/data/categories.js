// Category configuration — maps each React route to its
// original page's hero text, filter buttons and product list.

import {
  menswear, makeup, bags, shoes, kidswear, sunglasses, watches,
  womenswear, jewellery, accessories, heels,
} from './products.js';

export const categories = {
  womenswear: {
    title: 'Womenswear',
    label: 'Collection 2026',
    count: '5 pieces this season',
    filters: null,
    items: womenswear,
  },
  menswear: {
    title: 'Menswear',
    label: 'The Tailored Edit',
    count: '12 pieces this season',
    filters: [
      { key: 'all', label: 'All' },
      { key: 'suit', label: 'Suits' },
      { key: 'casual', label: 'Casual' },
      { key: 'outerwear', label: 'Outerwear' },
    ],
    items: menswear,
  },
  kidswear: {
    title: 'Kidswear',
    label: 'Collection 2026',
    count: '15 pieces this season',
    filters: [
      { key: 'all', label: 'All' },
      { key: 'top', label: 'Tops' },
      { key: 'bottom', label: 'Bottoms' },
      { key: 'set', label: 'Sets' },
    ],
    items: kidswear,
  },
  shoes: {
    title: 'Shoes',
    label: 'Sneakers · Loafers · Boots · Flats',
    count: '16 styles this season',
    filters: [
      { key: 'all', label: 'All' },
      { key: 'heels', label: 'Heels' },
      { key: 'sneakers', label: 'Sneakers' },
      { key: 'boots', label: 'Boots' },
      { key: 'flats', label: 'Flats' },
    ],
    items: shoes,
  },
  bags: {
    title: 'Bags',
    label: 'Carry with Intent',
    count: '12 styles this season',
    filters: [
      { key: 'all', label: 'All' },
      { key: 'shoulder', label: 'Shoulder' },
      { key: 'tote', label: 'Tote' },
      { key: 'clutch', label: 'Clutch' },
      { key: 'mini', label: 'Mini' },
    ],
    items: bags,
  },
  sunglasses: {
    title: 'Sunglasses',
    label: 'Frame the World',
    count: '10 styles this season',
    filters: [
      { key: 'all', label: 'All' },
      { key: 'aviator', label: 'Aviator' },
      { key: 'cat-eye', label: 'Cat Eye' },
      { key: 'round', label: 'Round' },
      { key: 'square', label: 'Square' },
    ],
    items: sunglasses,
  },
  watches: {
    title: 'Watches',
    label: 'Time, Considered',
    count: '10 styles this season',
    filters: [
      { key: 'all', label: 'All' },
      { key: 'classic', label: 'Classic' },
      { key: 'minimal', label: 'Minimal' },
      { key: 'sport', label: 'Sport' },
    ],
    items: watches,
  },
  makeup: {
    title: 'Makeup',
    label: 'Your Ritual',
    count: '10 pieces this season',
    filters: [
      { key: 'all', label: 'All' },
      { key: 'lips', label: 'Lips' },
      { key: 'face', label: 'Face' },
      { key: 'eyes', label: 'Eyes' },
    ],
    items: makeup,
  },
  jewellery: {
    title: 'Jewellery',
    label: 'Fine & Fashion Jewellery',
    count: '5 pieces this season',
    filters: null,
    items: jewellery,
  },
  accessories: {
    title: 'Accessories',
    label: 'Scarves · Belts · Hats',
    count: '5 pieces this season',
    filters: null,
    items: accessories,
  },
  heels: {
    title: 'Heels',
    label: 'Stilettos · Block · Kitten',
    count: '4 styles this season',
    filters: null,
    items: heels,
  },
};
