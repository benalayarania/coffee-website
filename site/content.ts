/** Everything the page says. Coffee House is an invented café, so there is no real address, review or statistic here. */

export const SITE = {
  name: 'Coffee House',
  url: 'https://benalayarania.github.io/coffee-website/',
  title: 'Coffee House: coffee, cakes and time to sit down',
  description: 'The website of an invented neighbourhood café: espresso and filter coffee, home-made cakes, burgers and cold drinks. A web design project by Rania Ben Alaya.',
}

export interface Item { name: string; price: string; text: string }
export interface Category { id: string; name: string; image: string; alt: string; items: Item[] }
const item = (name: string, price: string, text: string): Item => ({ name, price, text })

export const MENU: Category[] = [
  {
    id: 'hot', name: 'Hot drinks', image: 'cappuccino', alt: 'Cappuccino with a leaf drawn in the foam',
    items: [
      item('Espresso', '3.50', 'Short, strong and sweet at the end.'),
      item('Cappuccino', '4.00', 'Equal parts espresso, milk and foam.'),
      item('Caffè latte', '4.50', 'Espresso with plenty of steamed milk.'),
      item('Mocha', '4.75', 'Espresso, steamed milk and dark chocolate.'),
      item('Americano', '3.25', 'Espresso and hot water, for a longer cup.'),
      item('Hot chocolate', '4.00', 'Thick cocoa under whipped cream.'),
    ],
  },
  {
    id: 'cold', name: 'Cold drinks', image: 'iced-latte', alt: 'Iced latte with milk swirling into the coffee',
    items: [
      item('Iced latte', '4.75', 'Espresso and cold milk over ice.'),
      item('Cold brew', '4.50', 'Steeped for 18 hours. Smooth, never bitter.'),
      item('Frappé', '5.00', 'Blended with ice and topped with cream.'),
      item('Iced mocha', '5.00', 'Chocolate, espresso and milk, well chilled.'),
      item('Iced americano', '3.75', 'Espresso, cold water, ice. That is all.'),
      item('Affogato', '5.50', 'Hot espresso poured over vanilla ice cream.'),
    ],
  },
  {
    id: 'desserts', name: 'Cakes', image: 'cheesecake', alt: 'Slice of cheesecake covered with blueberries',
    items: [
      item('Chocolate cake', '5.50', 'Layers of sponge and dark ganache.'),
      item('Cheesecake', '5.75', 'Baked, on a buttery crust.'),
      item('Tiramisu', '6.00', 'Espresso-soaked layers and mascarpone.'),
      item('Butter croissant', '3.50', 'Crisp outside, soft inside.'),
      item('Blueberry muffin', '3.75', 'More blueberry than muffin.'),
      item('Cinnamon roll', '4.00', 'Served warm, with cream-cheese icing.'),
    ],
  },
  {
    id: 'mains', name: 'Burgers and fries', image: 'burger', alt: 'Cheeseburger in a glossy bun',
    items: [
      item('Beef burger', '8.50', 'Cheddar, lettuce, tomato, house sauce.'),
      item('Grilled chicken burger', '8.00', 'Chicken breast with chipotle mayonnaise.'),
      item('Veggie burger', '7.50', 'A house-made patty of seasonal vegetables.'),
      item('Fries', '3.50', 'Golden, crisp, lightly salted.'),
      item('Loaded fries', '5.50', 'Cheese sauce, bacon and spring onion.'),
      item('Onion rings', '4.00', 'In a light beer batter.'),
    ],
  },
  {
    id: 'fresh', name: 'Juices and teas', image: 'lemonade', alt: 'Glass of lemonade with mint and lemon slices',
    items: [
      item('Lemonade', '3.50', 'Pressed lemons, a little sugar.'),
      item('Iced tea', '3.25', 'Brewed every day, sweet or plain.'),
      item('Orange juice', '4.00', 'Squeezed when you order.'),
      item('Mint mojito, no alcohol', '4.50', 'Lime, fresh mint and soda.'),
      item('Berry smoothie', '5.00', 'Mixed berries, yogurt and honey.'),
      item('Sparkling water', '2.50', 'Chilled, with a slice of citrus.'),
    ],
  },
  {
    id: 'sets', name: 'Sets', image: 'croissant', alt: 'Croissants under a shower of icing sugar',
    items: [
      item('Breakfast', '9.50', 'Coffee, croissant and a cup of fresh fruit.'),
      item('Coffee and pastry', '6.50', 'Any hot coffee with any pastry.'),
      item('Lunch', '11.00', 'Burger, fries and a juice or tea.'),
      item('Movie night', '8.75', 'Loaded fries, two drinks, one dessert to share.'),
      item('Study table', '7.25', 'Any coffee with one refill, and a muffin.'),
      item('Family box', '18.00', 'Two mains, two sides and four drinks.'),
    ],
  },
]

const find = (name: string) => MENU.flatMap((c) => c.items).find((i) => i.name === name)!
export const FAVOURITES = [
  { ...find('Espresso'), image: 'espresso', alt: 'Espresso with a small heart in the foam, on a pale blue saucer' },
  { ...find('Iced latte'), image: 'iced-latte', alt: 'Iced latte in a tall glass' },
  { ...find('Cappuccino'), image: 'cappuccino', alt: 'Cappuccino seen from above' },
  { ...find('Cold brew'), image: 'cold-brew', alt: 'Cold coffee with cream sinking through the ice' },
  { ...find('Americano'), image: 'americano', alt: 'Black coffee in a white mug' },
  { ...find('Butter croissant'), image: 'croissant', alt: 'Croissants dusted with icing sugar' },
  { ...find('Cheesecake'), image: 'cheesecake', alt: 'Blueberry cheesecake' },
]

export const STEPS = [
  { title: 'Choose', text: 'Whole beans, bought in small amounts so they never get old.', image: 'beans', alt: 'Roasted coffee beans' },
  { title: 'Grind', text: 'Just before brewing. Ground coffee loses its scent in minutes.', image: 'portafilters', alt: 'Three coffee holders with a latte, ground coffee and whole beans' },
  { title: 'Pour', text: 'Slowly, by hand, when you order filter. It takes four minutes.', image: 'pour-over', alt: 'Hot water poured over a paper coffee filter' },
]

export const GALLERY = [
  { alt: 'Counter with hanging lamps, shelves and an espresso machine', width: 1600, height: 900 },
  { alt: 'Three cappuccinos in a row between green plants', width: 1100, height: 1650 },
  { alt: 'Friends raising three coffees over a table', width: 1600, height: 1067 },
  { alt: 'Tiramisu dusted with cocoa, with flowers behind', width: 1100, height: 1467 },
  { alt: 'French press on a round table under climbing plants', width: 1600, height: 1067 },
  { alt: 'Coffee tools, beans and a latte laid out on wood', width: 1600, height: 1067 },
  { alt: 'Glass of orange juice with a slice of orange', width: 1100, height: 1650 },
  { alt: 'Glowing café sign above dark shelves', width: 1600, height: 1058 },
]

export const HOURS: [string, string][] = [['Monday to Friday', '7:00 – 20:00'], ['Saturday and Sunday', '8:00 – 21:00']]
