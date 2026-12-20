import type { Project } from '../types'

export const lavka: Project = {
  slug: 'lavka',
  title: 'Печатная Лавка',
  subtitle: 'A print shop with a real-time price calculator',
  company: 'Печатная Лавка',
  type: 'E-commerce platform',
  year: 2026,
  order: 2,
  accent: '#d84943',
  cover: {
    src: '/media/lavka/lavka-cover.webp',
    alt: 'Home page of the Pechatnaya Lavka online print shop',
    width: 1440,
    height: 900,
  },
  blocks: [
    {
      type: 'hero',
      src: '/media/lavka/lavka-hero.webp',
      alt: 'Service catalog of the Pechatnaya Lavka print shop',
      width: 1440,
      height: 810,
    },
    {
      type: 'intro',
      summary:
        'Pechatnaya Lavka is a chain of print shops and copy centers in Saint Petersburg. The task: let customers pick a product, see the exact price and ready date, and upload their artwork without calling a manager.',
      role: 'Product Designer and Full-Stack Developer',
      team: ['Product Design', 'Frontend Development', 'Backend Development'],
      deliverables: [
        'Web storefront',
        'Online price calculator',
        'Artwork requirements guide',
        'Checkout and customer account',
        'Mobile app',
      ],
    },
    { type: 'heading', level: 1, text: 'Context' },
    {
      type: 'text',
      text: 'Ordering print usually turns into a chain of questions: which paper, which finish, what quantity, when it will be ready. Every answer used to go through a phone call or a messenger.\n\nThe new storefront moves that conversation into the interface. Visitors pick a category, configure a product, and watch the price and ready date update, with a manager one click away if anything is unclear.',
    },
    {
      type: 'video',
      src: '/media/lavka/lavka-walkthrough-home.webm',
      poster: '/media/lavka/poster-walkthrough-home.webp',
      alt: 'Walkthrough of the Pechatnaya Lavka home page and service catalog',
    },
    { type: 'heading', level: 2, text: 'Catalog by task' },
    {
      type: 'text',
      text: 'Services are grouped by what the customer wants to do: printing, large-format printing, copy center, and stamps and seals. A product card shows the essentials right away, the minimum price per unit and the production time, so the decision starts before the calculator is even opened.\n\nA search field with popular queries (business cards, stickers, banners) helps those who already know what they need.',
    },
    {
      type: 'video',
      src: '/media/lavka/lavka-walkthrough-catalog.webm',
      poster: '/media/lavka/poster-walkthrough-catalog.webp',
      alt: 'Browsing the business cards category and its configuration options',
    },
    { type: 'heading', level: 2, text: 'Price calculator' },
    {
      type: 'text',
      text: 'Every product has its own calculator: size, paper, lamination, color mode and sides, corner rounding, and quantity. The order summary and the total always sit next to the form, and the ready date is calculated together with the price.\n\nPrices are recalculated and verified on the server, so the price the customer sees is the same one that goes into the order.',
    },
    {
      type: 'image-full',
      variant: 'capped',
      src: '/media/lavka/lavka-calculator.webp',
      alt: 'Business card calculator with options, order summary and total price',
      width: 1440,
      height: 900,
    },
    {
      type: 'video',
      src: '/media/lavka/lavka-walkthrough-calculator.webm',
      poster: '/media/lavka/poster-walkthrough-calculator.webp',
      alt: 'The total price updates as lamination, sides and quantity change',
    },
    { type: 'heading', level: 2, text: 'Artwork requirements' },
    {
      type: 'text',
      text: 'Most printing delays come from files that are not ready for production. The requirements section explains the rules once, in plain language: 1:1 scale, 2–3 mm bleed, a safe zone, CMYK only and 300 DPI.\n\nThe guide is split by product type and ends with a pre-submission checklist and a list of common mistakes. Uploaded artwork goes to cloud storage and is checked before printing.',
    },
    {
      type: 'scroll-video',
      src: '/media/lavka/lavka-walkthrough-requirements.webm',
      poster: '/media/lavka/poster-walkthrough-requirements.webp',
    },
    {
      type: 'image-full',
      variant: 'capped',
      src: '/media/lavka/lavka-requirements.webp',
      alt: 'Artwork requirements page with the recommended file format and key rules',
      width: 1440,
      height: 900,
    },
    { type: 'heading', level: 2, text: 'Copy center locations' },
    {
      type: 'text',
      text: 'Pickup points are part of the product. The contacts page lists every branch with the nearest metro station and opening hours, plus a link to the route on the map, so customers can choose the closest address before placing an order.',
    },
    {
      type: 'video-pair',
      items: [
        {
          src: '/media/lavka/lavka-walkthrough-catalog.webm',
          poster: '/media/lavka/poster-walkthrough-catalog.webp',
          alt: 'Business cards category with the available product options',
        },
        {
          src: '/media/lavka/lavka-walkthrough-contacts.webm',
          poster: '/media/lavka/poster-walkthrough-contacts.webp',
          alt: 'Contacts page with the list of copy center branches',
        },
      ],
    },
    { type: 'heading', level: 2, text: 'Mobile version and app' },
    {
      type: 'text',
      text: 'Many print orders start on a phone, so the calculator, catalog and artwork requirements use a single column with large tap targets. The native mobile app serves both customers and managers, and uses the same price calculation logic and the same design tokens.',
    },
    {
      type: 'media-grid',
      items: [
        {
          kind: 'image',
          src: '/media/lavka/lavka-app-home.webp',
          alt: 'Mobile app home screen: new requests, orders in progress and tasks that need attention',
          width: 660,
          height: 1179,
        },
        {
          kind: 'image',
          src: '/media/lavka/lavka-app-catalog.webp',
          alt: 'Service catalog in the mobile app with print categories',
          width: 660,
          height: 1164,
        },
        {
          kind: 'video',
          src: '/media/lavka/lavka-mobile-walkthrough.webm',
          poster: '/media/lavka/poster-mobile-walkthrough.webp',
          alt: 'Walkthrough of the Pechatnaya Lavka mobile version',
        },
      ],
    },
    { type: 'spacer', size: 'lg' },
  ],
}
