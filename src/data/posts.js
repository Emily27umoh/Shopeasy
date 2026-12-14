import { getImage } from './images'

export const categories = ['Fashion', 'Electronics', 'Tips']

// Turns '2026-12-10' into '10 Dec 2026'
export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

// ⭐ ALL YOUR POSTS LIVE HERE.
// image: getImage('blog-1') = the picture named blog-1 in src/assets/blog
// readTime is just a number. The pages add the words "min read".
// content blocks: 'heading', 'paragraph' or 'tip'
export const posts = [
  {
    slug: 'harmattan-outfits',
    title: '5 Outfits for the Harmattan Season',
    category: 'Fashion',
    date: '2026-12-10',
    readTime: 5,
    views: 980,
    image: getImage('blog-1'),
    summary:
      'Dry, dusty and cool mornings call for smart layering. Here are five easy outfits that keep you comfortable and stylish.',
    content: [
      { type: 'paragraph', text: 'Harmattan mornings can be chilly while afternoons stay warm, so the secret is layers you can add or remove during the day.' },
      { type: 'heading', text: 'Start with a light base' },
      { type: 'paragraph', text: 'A soft cotton top or shirt works as a base for almost any outfit. Choose neutral colours so you can mix and match easily.' },
      { type: 'tip', text: 'Keep a light jacket or cardigan in your bag. You will use it more than you think.' },
      { type: 'heading', text: 'Protect your skin and lips' },
      { type: 'paragraph', text: 'The dry air can be hard on your skin. Moisturiser and lip balm are as important as any outfit.' },
    ],
  },
  {
    slug: 'choose-wireless-earbuds',
    title: 'How to Choose the Right Wireless Earbuds',
    category: 'Electronics',
    date: '2026-12-08',
    readTime: 4,
    views: 1250,
    image: getImage('blog-3'),
    summary:
      'Battery life, comfort and sound quality: here is what to check before you buy your next pair of earbuds.',
    content: [
      { type: 'paragraph', text: 'There are hundreds of earbuds to pick from, and a high price does not always mean a better pair. Focus on what matters for how you will use them.' },
      { type: 'heading', text: 'Check the battery life' },
      { type: 'paragraph', text: 'Look at how many hours you get from one charge, and how many extra charges the case holds. For daily use, more is better.' },
      { type: 'heading', text: 'Comfort comes first' },
      { type: 'paragraph', text: 'If they hurt after an hour, you will stop using them. Choose a pair that comes with different ear tip sizes.' },
      { type: 'tip', text: 'Read the return policy before you buy, in case the fit is not right for you.' },
    ],
  },
  {
    slug: 'shop-safely-online',
    title: 'How to Shop Safely Online',
    category: 'Tips',
    date: '2026-12-05',
    readTime: 3,
    views: 760,
    image: getImage('blog-2'),
    summary:
      'A few simple habits can keep your money and your details safe when you shop online.',
    content: [
      { type: 'paragraph', text: 'Online shopping is easy and convenient, and a few simple habits make it much safer.' },
      { type: 'heading', text: 'Check the seller' },
      { type: 'paragraph', text: 'Look for clear contact details, honest reviews and a return policy. If a price looks too good to be true, be careful.' },
      { type: 'heading', text: 'Protect your details' },
      { type: 'paragraph', text: 'Never share your PIN or one-time passwords with anyone, even if they say they work for a shop or a bank.' },
      { type: 'tip', text: 'Keep screenshots of your order and payment confirmation until your item arrives.' },
    ],
  },
  {
    slug: 'pick-the-right-sneakers',
    title: 'How to Pick the Right Sneakers',
    category: 'Fashion',
    date: '2026-12-02',
    readTime: 4,
    views: 640,
    image: getImage('blog-4'),
    summary:
      'The right pair should feel good from the first day. Here is how to choose sneakers for work, school or weekends.',
    content: [
      { type: 'paragraph', text: 'A good pair of sneakers can go with almost everything in your wardrobe, so it is worth choosing carefully.' },
      { type: 'heading', text: 'Try them on in the afternoon' },
      { type: 'paragraph', text: 'Feet swell a little during the day. Trying shoes on later in the day helps you get a size that stays comfortable.' },
      { type: 'tip', text: 'Leave a thumb of space between your longest toe and the front of the shoe.' },
    ],
  },
  {
    slug: 'make-your-phone-battery-last',
    title: 'Back to the Village? Your Christmas Travel Survival Kit',
    category: 'Electronics',
    date: '2026-11-28',
    readTime: 4,
    views: 1100,
    image: getImage('blog-2'),
    summary:
      'It’s that time of the year again. The Christmas plans are coming together, and for many Nigerians, that means one thing: it’s time to travel home.',
    content: [
      { type: 'paragraph', text: 'Most phone batteries can last longer than you think if you look after them and manage a few settings.' },
      { type: 'heading', text: 'Lower the screen brightness' },
      { type: 'paragraph', text: 'The screen uses a lot of power. Turning on automatic brightness or lowering it a little can make a big difference.' },
      { type: 'heading', text: 'Keep it cool' },
      { type: 'paragraph', text: 'Heat is bad for batteries. Avoid leaving your phone in a hot car or in direct sunlight.' },
      { type: 'tip', text: 'Close apps you are not using, and keep your phone updated.' },
    ],
  },
  {
    slug: 'delivery-and-returns-explained',
    title: 'Our Delivery and Returns Explained',
    category: 'Tips',
    date: '2026-11-25',
    readTime: 3,
    views: 520,
    image: getImage('blog-6'),
    summary:
      'Everything you need to know about how your order reaches you, and what to do if something is not right.',
    content: [
      { type: 'paragraph', text: 'We want you to feel confident when you order from ShopEasy. Here is how delivery and returns work.' },
      { type: 'heading', text: 'Delivery' },
      { type: 'paragraph', text: 'Orders are packed and sent as quickly as possible. You can follow your order and contact us if you have any questions.' },
      { type: 'heading', text: 'Returns' },
      { type: 'paragraph', text: 'If an item is not what you expected, contact us and we will explain the steps to return it.' },
      { type: 'tip', text: 'Edit this post with your real delivery times and return rules.' },
    ],
  },
]