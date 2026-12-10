/*
 * AREA PAGES, one per part of Kochi the shop wants to be found from (added 4 Nov 2026).
 *
 * These are built from the homepage's own sections (real shop photos, product rails, the
 * send-your-list block, reviews), not from the text-only landing template, so a visitor who
 * lands here first sees the shop, not an article.
 *
 * TRUTH RULE (same as landingPages.js): every claim is one the site already publishes.
 * Address, hours, below MRP, GST invoice and volume pricing for bulk, no fixed minimum to ask,
 * "Delivery for corporate orders only, T&C apply" (SendListSection), photos and PDFs of lists
 * accepted, free parking (footer), 2027 diaries with the company name, min 100, about 10 days. No travel times or
 * distances: none are verified. Directions go to Google Maps with the area as the start.
 *
 * Plain JS, no imports, so tools/prerender-landing.mjs can read it too.
 */

const DEST = 'Stationery Point, Katti Tower, Janatha Junction, Vyttila, Kochi';
export const directionsUrl = (origin) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(DEST)}`;

export const areaPages = [
  {
    slug: 'stationery-kakkanad-infopark',
    area: 'Kakkanad and Infopark',
    navLabel: 'Kakkanad & Infopark',
    title: 'Stationery for Kakkanad & Infopark | Stationery Point',
    description:
      'Office stationery for Kakkanad & Infopark: copier paper, files, pens and 2027 custom diaries below MRP with GST invoices. Send your supply list on WhatsApp.',
    eyebrow: 'For Kakkanad & Infopark offices',
    h1: 'Office stationery for Kakkanad and Infopark',
    lead:
      'Send your office supply list on WhatsApp and we reply with prices. Below MRP, GST invoice, and delivery for corporate orders (T&C apply). Or collect it from our shop at Janatha Junction, Vyttila.',
    waMessage: 'Hi Stationery Point, we are an office in Kakkanad / Infopark. Our supply list: ',
    directionsFrom: 'Infopark, Kakkanad, Kochi',
    tilesHeading: 'What offices order from us',
    collections: ['copier-paper', 'pens', 'whiteboards', 'tapes', 'notebooks', 'diaries'],
    rail: 'diaries',
    faqs: [
      {
        q: 'Do you deliver to Infopark and Kakkanad?',
        a: 'Yes, for corporate orders (T&C apply). Send your list on WhatsApp and we confirm price and delivery together.',
      },
      {
        q: 'Do you give a GST invoice?',
        a: 'Yes. Bulk and office orders get a GST invoice and volume pricing below MRP.',
      },
      {
        q: 'Is there a minimum order?',
        a: 'Not for asking. Send your list with quantities and we quote for it. The 2027 diaries with your company name start at 100 pieces and are ready in about 10 days.',
      },
      {
        q: 'Can we send a list as a photo or PDF?',
        a: 'Yes. A photo of a handwritten list, a PDF or a typed list all work on WhatsApp.',
      },
    ],
    related: ['stationery-shop-panampilly-nagar', 'stationery-shop-vyttila-nh-bypass'],
    landingLinks: ['corporate-diaries-kochi', 'office-stationery-kochi'],
  },
  {
    slug: 'stationery-shop-panampilly-nagar',
    area: 'Panampilly Nagar',
    navLabel: 'Panampilly Nagar',
    title: 'Stationery near Panampilly Nagar | Stationery Point',
    description:
      'School stationery, art supplies and return gifts near Panampilly Nagar, below MRP. Send your school list on WhatsApp and collect in Vyttila.',
    eyebrow: 'Near Panampilly Nagar',
    h1: 'Stationery and art supplies near Panampilly Nagar',
    lead:
      'School lists, art materials and return gifts, all below MRP. Send the list on WhatsApp and we pack it before you arrive at Janatha Junction, Vyttila.',
    waMessage: 'Hi Stationery Point, I am near Panampilly Nagar. My list: ',
    directionsFrom: 'Panampilly Nagar, Kochi',
    tilesHeading: 'What families nearby come in for',
    collections: ['notebooks', 'school-bags', 'colour-pencils', 'sketch', 'crayons', 'brushes', 'craft-material', 'return-gifts'],
    rail: 'new',
    faqs: [
      {
        q: 'Can I send my child’s school list?',
        a: 'Yes. Send a photo or PDF of the list on WhatsApp. We reply with prices and pack it so you can collect it quickly.',
      },
      {
        q: 'Which art brands do you carry?',
        a: 'Camel (Camlin), DOMS, Faber-Castell, Posca and Fevicryl are in our catalogue. If you need something specific, ask on WhatsApp first.',
      },
      {
        q: 'Do you deliver to Panampilly Nagar?',
        a: 'Delivery is for corporate orders (T&C apply). For home orders, send your list and collect it ready-packed at the shop.',
      },
      {
        q: 'When are you open?',
        a: 'Monday to Saturday, 9:30 AM to 8:00 PM. Closed on Sunday.',
      },
    ],
    related: ['stationery-kakkanad-infopark', 'stationery-shop-vyttila-nh-bypass'],
    landingLinks: ['school-stationery-kochi', 'art-and-craft-supplies-kochi', 'return-gifts-kochi'],
  },
  {
    slug: 'stationery-shop-vyttila-nh-bypass',
    area: 'Vyttila',
    navLabel: 'Vyttila NH Bypass',
    title: 'Stationery Shop near Vyttila NH Bypass | Stationery Point',
    description:
      'Stationery shop near NH 66 bypass, Vyttila: office supplies, copier paper and 2027 corporate diaries below MRP with GST invoice. Stop by or order on WhatsApp.',
    eyebrow: 'Near the NH Bypass, Vyttila',
    h1: 'Stationery shop near the NH Bypass, Vyttila',
    lead:
      'For showrooms, offices and clinics along the NH 66 bypass, and anyone passing through Vyttila. Copier paper, pens, files and 2027 diaries with your company name, below MRP with a GST invoice. Send your list on WhatsApp or stop in. Free parking.',
    waMessage: 'Hi Stationery Point, we are near the NH Bypass, Vyttila. Our list: ',
    directionsFrom: 'Vyttila Junction, Kochi',
    tilesHeading: 'What businesses on the bypass order',
    collections: ['copier-paper', 'pens', 'whiteboards', 'tapes', 'notebooks', 'diaries'],
    rail: 'diaries',
    faqs: [
      {
        q: 'Where exactly is the shop?',
        a: 'Ground Floor, Katti Tower, Jr Janatha Rd, Janatha Junction, Vyttila, opposite Metro Pillar No. 837. Free parking is available.',
      },
      {
        q: 'Do you deliver to offices and showrooms on the bypass?',
        a: 'Yes, for corporate orders (T&C apply). Send your list on WhatsApp and we confirm price and delivery together.',
      },
      {
        q: 'Do you give a GST invoice?',
        a: 'Yes. Bulk and office orders get a GST invoice and volume pricing below MRP.',
      },
      {
        q: 'When are you open?',
        a: 'Monday to Saturday, 9:30 AM to 8:00 PM. Closed on Sunday.',
      },
    ],
    related: ['stationery-kakkanad-infopark', 'stationery-shop-panampilly-nagar'],
    landingLinks: ['office-stationery-kochi', 'wholesale-stationery-kochi', 'corporate-diaries-kochi'],
  },
  {
    slug: 'stationery-shop-thykoodam',
    area: 'Thykoodam',
    navLabel: 'Thykoodam',
    title: 'Stationery Shop in Thykoodam | Stationery Point',
    description:
      'Everyday stationery for Thykoodam: pens, notebooks and school lists packed for quick pickup at our Vyttila shop, priced below MRP. Send your list on WhatsApp.',
    eyebrow: 'For Thykoodam and the Vyttila area',
    h1: 'Everyday stationery for Thykoodam',
    lead:
      'Pens, notebooks and school lists for families in Thykoodam. Walk in for the everyday items, or send your list on WhatsApp and we pack it so you can collect it quickly at Janatha Junction, Vyttila.',
    waMessage: 'Hi Stationery Point, I am in Thykoodam. My list: ',
    directionsFrom: 'Thykoodam, Kochi',
    tilesHeading: 'Everyday stationery for Thykoodam',
    collections: ['notebooks', 'pens', 'colour-pencils', 'crayons', 'tapes', 'school-bags'],
    rail: 'new',
    faqs: [
      {
        q: 'Can I buy a few everyday items without ordering ahead?',
        a: 'Yes. Walk in during opening hours, Monday to Saturday, 9:30 AM to 8:00 PM. Closed on Sunday.',
      },
      {
        q: 'How do school lists work for a family?',
        a: 'Send a photo or PDF of the list on WhatsApp, or type it out. We reply with prices and pack the order so it is ready to collect.',
      },
      {
        q: 'Where is the shop from Thykoodam?',
        a: 'Ground Floor, Katti Tower, Jr Janatha Rd, Janatha Junction, Vyttila, opposite Metro Pillar No. 837. Free parking is available.',
      },
      {
        q: 'Do I need to buy a set quantity?',
        a: 'No. There is no fixed minimum to ask. Send a short list or a full one and we quote for it.',
      },
    ],
    related: ['stationery-shop-vyttila-nh-bypass', 'stationery-shop-petta'],
    landingLinks: ['school-stationery-kochi', 'office-stationery-kochi'],
  },
  {
    slug: 'stationery-shop-maradu',
    area: 'Maradu',
    navLabel: 'Maradu',
    title: 'School Lists and Craft in Maradu | Stationery Point',
    description:
      'School lists, craft supplies and birthday return gifts for Maradu families, below MRP. Send the list as a photo, PDF or typed message and collect it in Vyttila.',
    eyebrow: 'For Maradu flats and families',
    h1: 'School lists, craft and return gifts for Maradu families',
    lead:
      'Apartment families in Maradu can send a school list, a craft order or birthday return gifts in one WhatsApp message. We reply with prices and pack the order so it is ready when you reach Janatha Junction, Vyttila.',
    waMessage: 'Hi Stationery Point, I am in Maradu. My list: ',
    directionsFrom: 'Maradu, Kochi',
    tilesHeading: 'What Maradu families order',
    collections: ['notebooks', 'school-bags', 'craft-material', 'return-gifts', 'crayons', 'colour-pencils'],
    rail: 'new',
    faqs: [
      {
        q: 'Can you put together return gifts for a birthday party?',
        a: 'Yes. Tell us the number of guests and your budget on WhatsApp. We reply with a price before you collect.',
      },
      {
        q: 'Do you stock craft kits for children?',
        a: 'We stock craft material and crayons. Send the project list on WhatsApp and we reply with prices.',
      },
      {
        q: 'Where do we collect the order?',
        a: 'From the shop at Ground Floor, Katti Tower, Jr Janatha Rd, Janatha Junction, Vyttila. Parking is free.',
      },
      {
        q: 'Can I type the school list instead of sending a photo?',
        a: 'Yes. A typed message on WhatsApp works as well as a photo or PDF.',
      },
    ],
    related: ['stationery-shop-thykoodam', 'stationery-shop-vennala'],
    landingLinks: ['school-stationery-kochi', 'return-gifts-kochi', 'art-and-craft-supplies-kochi'],
  },
  {
    slug: 'stationery-shop-petta',
    area: 'Petta',
    navLabel: 'Petta',
    title: 'Order on WhatsApp from Petta | Stationery Point',
    description:
      'Order school and office stationery on WhatsApp from Petta, then collect at our shop opposite Metro Pillar No. 837, Vyttila. Below MRP, with GST invoice.',
    eyebrow: 'For Petta and the metro line',
    h1: 'Order from Petta on WhatsApp, collect at Vyttila',
    lead:
      'Riding the metro from Petta? Send your school or office list on the way and we reply with prices. Collect the packed order at the shop, opposite Metro Pillar No. 837 at Janatha Junction.',
    waMessage: 'Hi Stationery Point, I am in Petta. My list: ',
    directionsFrom: 'Petta, Kochi',
    tilesHeading: 'School and office orders from Petta',
    collections: ['school-bags', 'copier-paper', 'pens', 'notebooks', 'tapes', 'diaries'],
    rail: 'new',
    faqs: [
      {
        q: 'How do I order before I set off?',
        a: 'Send your list on WhatsApp first. We reply with prices and pack the order, so it is ready when you reach the shop.',
      },
      {
        q: 'Does an office get a GST invoice?',
        a: 'Yes. Office and bulk orders get a GST invoice and volume pricing below MRP.',
      },
      {
        q: 'Where is the shop from the metro?',
        a: 'The shop is opposite Metro Pillar No. 837, at Janatha Junction, Vyttila. Free parking is available for those who come by car.',
      },
      {
        q: 'Can Petta orders be delivered to us?',
        a: 'Delivery is for corporate orders only (T&C apply). Home orders and family school lists are collected from the shop.',
      },
    ],
    related: ['art-supplies-thripunithura', 'stationery-shop-thykoodam'],
    landingLinks: ['school-stationery-kochi', 'office-stationery-kochi'],
  },
  {
    slug: 'stationery-shop-vennala',
    area: 'Vennala',
    navLabel: 'Vennala',
    title: 'Stationery for Vennala Homes and Offices | Stationery Point',
    description:
      'School lists and small-office supplies for Vennala homes and offices, quoted below MRP on WhatsApp. Collect the packed order from our Vyttila shop.',
    eyebrow: 'For Vennala homes and small offices',
    h1: 'School lists and small-office supplies for Vennala',
    lead:
      'Homes and small offices in Vennala can put the school list and the office order in one WhatsApp message. We reply with a price for each line, and you collect the packed order from Janatha Junction, Vyttila.',
    waMessage: 'Hi Stationery Point, I am in Vennala. My list: ',
    directionsFrom: 'Vennala, Kochi',
    tilesHeading: 'For homes and small offices in Vennala',
    collections: ['school-bags', 'notebooks', 'pens', 'tapes', 'copier-paper', 'whiteboards'],
    rail: 'new',
    faqs: [
      {
        q: 'Can a small office order only a few items?',
        a: 'Yes. There is no fixed minimum to ask. Send the list with quantities and we quote for it.',
      },
      {
        q: 'Can I send the school list and the office order together?',
        a: 'Yes. Put both in one WhatsApp message, or send two files. We reply with a price for each.',
      },
      {
        q: 'Will a small office get a GST bill?',
        a: 'Yes, office and bulk orders get a GST invoice. Ask for it when you send the list.',
      },
      {
        q: 'Is there free parking for a car?',
        a: 'Yes. Free parking is available at the Vyttila shop, Ground Floor, Katti Tower.',
      },
    ],
    related: ['stationery-shop-maradu', 'stationery-palarivattom'],
    landingLinks: ['office-stationery-kochi', 'school-stationery-kochi'],
  },
  {
    slug: 'stationery-shop-eroor',
    area: 'Eroor',
    navLabel: 'Eroor',
    title: 'Full School Stationery Lists for Eroor | Stationery Point',
    description:
      'Full school stationery lists for Eroor families: notebooks, school bags and colour pencils, packed below MRP. Send the list on WhatsApp and collect in Vyttila.',
    eyebrow: 'For Eroor school families',
    h1: 'Full school lists for Eroor, packed and ready to collect',
    lead:
      'Families in Eroor can send the whole school list in one go, with notebooks, pencils and bags. We reply with prices, pack every line together, and you collect it from Janatha Junction, Vyttila.',
    waMessage: 'Hi Stationery Point, I am in Eroor. My list: ',
    directionsFrom: 'Eroor, Kochi',
    tilesHeading: 'A full school list, packed',
    collections: ['notebooks', 'school-bags', 'colour-pencils', 'crayons', 'pens', 'sketch'],
    rail: 'new',
    faqs: [
      {
        q: 'Can you pack a whole school list in one order?',
        a: 'Yes. Send the list and we pack every line together, so you make one pickup at the shop.',
      },
      {
        q: 'Can we add a school bag to the list?',
        a: 'School bags are part of our range. Mention the bag you need in your WhatsApp message.',
      },
      {
        q: 'What if we only need some items from the list?',
        a: 'Send just the items you need. We quote for the lines you send.',
      },
      {
        q: 'Which colour pencil brands do you carry?',
        a: 'Camel and DOMS colour pencils are in our catalogue. If the school names another brand, write it in your message and we confirm before you come.',
      },
    ],
    related: ['stationery-shop-poonithura', 'art-supplies-thripunithura'],
    landingLinks: ['school-stationery-kochi', 'art-and-craft-supplies-kochi'],
  },
  {
    slug: 'stationery-palarivattom',
    area: 'Palarivattom',
    navLabel: 'Palarivattom',
    title: 'Palarivattom Office Supplies and Diaries | Stationery Point',
    description:
      'Copier paper, files and pens for Palarivattom offices, plus 2027 diaries with your name from 100 pieces. Below MRP, with a GST invoice.',
    eyebrow: 'For Palarivattom offices and businesses',
    h1: 'Copier paper, files and 2027 diaries for Palarivattom businesses',
    lead:
      'Offices and businesses in Palarivattom can send one supply list on WhatsApp. We quote copier paper, files and pens below MRP. The 2027 diaries carry your company name and start at 100 pieces.',
    waMessage: 'Hi Stationery Point, we are an office in Palarivattom. Our list: ',
    directionsFrom: 'Palarivattom, Kochi',
    tilesHeading: 'Office supplies ordered from Palarivattom',
    collections: ['copier-paper', 'pens', 'diaries', 'tapes', 'whiteboards', 'notebooks'],
    rail: 'diaries',
    faqs: [
      {
        q: 'Can my company name go on the 2027 diaries?',
        a: 'Yes. The diaries carry your company name. The minimum is 100 pieces, and they take about 10 days.',
      },
      {
        q: 'Do you deliver to Palarivattom offices?',
        a: 'Delivery is for corporate orders only (T&C apply). Send your list and we confirm the price and delivery together.',
      },
      {
        q: 'Do office orders get a GST invoice?',
        a: 'Yes. Bulk and office orders get a GST invoice and volume pricing below MRP.',
      },
      {
        q: 'Can an office send copier paper and files in one message?',
        a: 'Yes. Put the whole office list in one WhatsApp message and we reply with a price for each item.',
      },
    ],
    related: ['stationery-edappally', 'stationery-shop-vennala'],
    landingLinks: ['corporate-diaries-kochi', 'office-stationery-kochi'],
  },
  {
    slug: 'stationery-edappally',
    area: 'Edappally',
    navLabel: 'Edappally',
    title: 'Bulk Office Stationery in Edappally | Stationery Point',
    description:
      'Bulk office stationery for Edappally offices, clinics and showrooms. Volume pricing and monthly restock lists, quoted on WhatsApp, with a GST invoice.',
    eyebrow: 'For Edappally offices, clinics and showrooms',
    h1: 'Bulk office stationery and monthly restocking for Edappally',
    lead:
      'For clinics, showrooms and offices in Edappally that restock every month. Send the quantities on WhatsApp and we quote the list again each time. Volume pricing is below MRP, with a GST invoice on bulk orders.',
    waMessage: 'Hi Stationery Point, we are an office in Edappally. Our list: ',
    directionsFrom: 'Edappally, Kochi',
    tilesHeading: 'Bulk and monthly supplies for Edappally',
    collections: ['copier-paper', 'whiteboards', 'tapes', 'pens', 'notebooks', 'diaries'],
    rail: 'diaries',
    faqs: [
      {
        q: 'Can we set up a monthly list with the same items?',
        a: 'Yes. Send the list with quantities, and send it again each month. We quote each one.',
      },
      {
        q: 'What is volume pricing for bulk?',
        a: 'Bulk orders get volume pricing below MRP. Send the quantities and we quote the price for the full order.',
      },
      {
        q: 'Do clinics and showrooms get corporate delivery?',
        a: 'Delivery is for corporate orders only (T&C apply). Ask on WhatsApp whether your order qualifies.',
      },
      {
        q: 'Can staff diaries be ordered in bulk?',
        a: 'Yes. The 2027 diaries carry your company name, start at 100 pieces and take about 10 days.',
      },
    ],
    related: ['stationery-palarivattom', 'stationery-shop-kadavanthra'],
    landingLinks: ['wholesale-stationery-kochi', 'corporate-diaries-kochi'],
  },
  {
    slug: 'art-supplies-thripunithura',
    area: 'Thripunithura',
    navLabel: 'Thripunithura',
    title: 'Art Supplies for Thripunithura Artists | Stationery Point',
    description:
      'Brushes, sketchbooks, colours and craft material for Thripunithura painters, art students and hobbyists. Camel, DOMS and Faber-Castell, priced below MRP.',
    eyebrow: 'For Thripunithura artists and hobbyists',
    h1: 'Art supplies for painters, students and hobbyists in Thripunithura',
    lead:
      'Painters, art students and hobbyists in Thripunithura can shop brushes, sketchbooks, colours and craft material from our Vyttila shop. If you need one specific item, ask on WhatsApp before you travel.',
    waMessage: 'Hi Stationery Point, I am in Thripunithura. My list: ',
    directionsFrom: 'Thripunithura, Kochi',
    tilesHeading: 'Art and craft ordered by Thripunithura hobbyists',
    collections: ['brushes', 'sketch', 'colour-pencils', 'craft-material', 'crayons'],
    rail: 'new',
    faqs: [
      {
        q: 'What art brands can I find here?',
        a: 'Camel, DOMS, Faber-Castell, Posca and Fevicryl are in our catalogue. For a specific brand or item, ask on WhatsApp first.',
      },
      {
        q: 'I need one specific item. What should I do before travelling?',
        a: 'Send the item name on WhatsApp before you travel. We reply with the price and whether it is available.',
      },
      {
        q: 'Do you have canvas for painting?',
        a: 'Canvas is part of our art range. Ask on WhatsApp for the size you need.',
      },
      {
        q: 'Can I park when I visit the shop?',
        a: 'Yes. Free parking is available at the shop in Vyttila.',
      },
    ],
    related: ['stationery-shop-petta', 'stationery-shop-eroor'],
    landingLinks: ['art-and-craft-supplies-kochi', 'school-stationery-kochi'],
  },
  {
    slug: 'stationery-shop-chambakkara',
    area: 'Chambakkara',
    navLabel: 'Chambakkara',
    title: 'Everyday Stationery in Chambakkara | Stationery Point',
    description:
      'Pens, notebooks and return gifts for Chambakkara, packed for quick pickup at our Vyttila shop and priced below MRP. Send a list on WhatsApp or walk in.',
    eyebrow: 'For Chambakkara and nearby homes',
    h1: 'Everyday pens, notebooks and return gifts for Chambakkara',
    lead:
      'For Chambakkara residents who need the everyday things fast: pens, a few notebooks, or a set of return gifts for an event. Send the list on WhatsApp so it is packed before you come, or walk in during opening hours.',
    waMessage: 'Hi Stationery Point, I am in Chambakkara. My list: ',
    directionsFrom: 'Chambakkara, Kochi',
    tilesHeading: 'Everyday items for Chambakkara',
    collections: ['pens', 'notebooks', 'return-gifts', 'tapes', 'school-bags', 'crayons'],
    rail: 'new',
    faqs: [
      {
        q: 'Can I buy a few items without ordering ahead?',
        a: 'Yes. Walk in during opening hours and pick up what you need.',
      },
      {
        q: 'How quickly can I collect a packed order?',
        a: 'Send the list on WhatsApp and we pack it, so you can collect it quickly.',
      },
      {
        q: 'Can we order return gifts for an event?',
        a: 'Yes. Send the number of gifts and the event date on WhatsApp. We reply with the price.',
      },
      {
        q: 'Do I need to plan parking for a short visit?',
        a: 'Free parking is available at the shop, so a short visit does not need planning.',
      },
    ],
    related: ['stationery-shop-kadavanthra', 'stationery-shop-thykoodam'],
    landingLinks: ['return-gifts-kochi', 'school-stationery-kochi'],
  },
  {
    slug: 'stationery-shop-kadavanthra',
    area: 'Kadavanthra',
    navLabel: 'Kadavanthra',
    title: 'Kadavanthra Office and School Stationery | Stationery Point',
    description:
      'Supplies for small firms and school lists for families in Kadavanthra, packed for pickup in Vyttila. Below MRP, with a GST invoice for office and bulk orders.',
    eyebrow: 'For Kadavanthra firms and families',
    h1: 'Office supplies for small firms and school lists for Kadavanthra families',
    lead:
      'Small firms and families in Kadavanthra can both order from one shop. Send an office list for copier paper, files and pens, or a school list for the children. We reply with prices and pack the order for you.',
    waMessage: 'Hi Stationery Point, we are an office in Kadavanthra. Our list: ',
    directionsFrom: 'Kadavanthra, Kochi',
    tilesHeading: 'Office and school orders from Kadavanthra',
    collections: ['copier-paper', 'pens', 'tapes', 'school-bags', 'notebooks', 'diaries'],
    rail: 'diaries',
    faqs: [
      {
        q: 'Can a small firm order without a large quantity?',
        a: 'Yes. There is no fixed minimum to ask. Send the list and we quote it.',
      },
      {
        q: 'Will the firm get a GST bill?',
        a: 'Yes. Office and bulk orders get a GST invoice. Give the firm name when you send the list.',
      },
      {
        q: 'Can we send the school list for our children?',
        a: 'Yes. Send it as a photo, PDF or typed message on WhatsApp, and we pack it for collection.',
      },
      {
        q: 'Are diaries only for big orders?',
        a: 'No. Single 2027 diaries are sold at the counter. Diaries with your company name start at 100 pieces and take about 10 days.',
      },
    ],
    related: ['stationery-edappally', 'stationery-shop-chambakkara'],
    landingLinks: ['office-stationery-kochi', 'school-stationery-kochi', 'corporate-diaries-kochi'],
  },
  {
    slug: 'stationery-shop-poonithura',
    area: 'Poonithura',
    navLabel: 'Poonithura',
    title: 'Stationery for Poonithura Students | Stationery Point',
    description:
      'Exam stationery, school lists and craft projects for Poonithura students and families. Pens, notebooks and colour pencils, below MRP. Send the list on WhatsApp.',
    eyebrow: 'For Poonithura students and families',
    h1: 'School lists, exam stationery and craft projects for Poonithura',
    lead:
      'Students in Poonithura can order exam pens and notebooks, a school list, or craft supplies for a project. Send it on WhatsApp and we reply with prices for each line.',
    waMessage: 'Hi Stationery Point, I am in Poonithura. My list: ',
    directionsFrom: 'Poonithura, Kochi',
    tilesHeading: 'Study and craft for Poonithura students',
    collections: ['pens', 'notebooks', 'craft-material', 'colour-pencils', 'sketch', 'brushes'],
    rail: 'new',
    faqs: [
      {
        q: 'What exam stationery can a student order?',
        a: 'Pens and notebooks are the core items. Send the exam list and we reply with prices for each line.',
      },
      {
        q: 'Can you pack a craft project list?',
        a: 'Yes. Send the project list with craft material and colour pencils, and we pack it for pickup.',
      },
      {
        q: 'Can a student order only some items from the list?',
        a: 'Yes. Send the items you need and we quote for those lines.',
      },
      {
        q: 'What is the quickest way to order before exams?',
        a: 'Send the exam list on WhatsApp with the number of each item. We reply with prices so you can collect it packed.',
      },
    ],
    related: ['stationery-shop-eroor', 'stationery-shop-thykoodam'],
    landingLinks: ['school-stationery-kochi', 'art-and-craft-supplies-kochi'],
  },
  {
    slug: 'stationery-shop-thevara',
    area: 'Thevara',
    navLabel: 'Thevara',
    title: 'Thevara Student Stationery and Art Supplies | Stationery Point',
    description:
      'Notebooks, sketch and craft material and exam pens for students in Thevara, below MRP. Send the whole list in one WhatsApp message.',
    eyebrow: 'For students in Thevara',
    h1: 'Assignment, project and sketch supplies for Thevara students',
    lead:
      'Students in Thevara can order notebooks, sketch and craft material and exam pens from one list. Send it on WhatsApp and we reply with prices for each line, then pack the order for collection.',
    waMessage: 'Hi Stationery Point, I am a student in Thevara. My list: ',
    directionsFrom: 'Thevara, Kochi',
    tilesHeading: 'Project and sketch supplies for Thevara students',
    collections: ['notebooks', 'sketch', 'colour-pencils', 'pens', 'copier-paper', 'craft-material'],
    rail: 'new',
    faqs: [
      {
        q: 'Can a student order notebooks for the whole semester in one go?',
        a: 'Yes. Send the notebook list and we reply with a price for each line.',
      },
      {
        q: 'Do you have drawing material for an art assignment?',
        a: 'Yes. Send the list with the sketchbooks and colour pencils you need, and we quote every line before we pack it.',
      },
      {
        q: 'Can I buy exam pens from a short list?',
        a: 'Yes. Type the pens and the number you need on WhatsApp. There is no fixed minimum to ask.',
      },
      {
        q: 'Can I send a list as a photo from my phone?',
        a: 'Yes. Photos, PDFs and typed lists are all accepted on WhatsApp. We reply with prices and pack the order for collection.',
      },
    ],
    related: ['stationery-shop-panampilly-nagar', 'stationery-shop-maradu'],
    landingLinks: ['school-stationery-kochi', 'art-and-craft-supplies-kochi'],
  },
  {
    slug: 'stationery-ravipuram',
    area: 'Ravipuram',
    navLabel: 'Ravipuram',
    title: 'MG Road Office Restock in Ravipuram | Stationery Point',
    description:
      'Copier paper, pens, files and tapes for Ravipuram offices, shops and clinics. Send one list on WhatsApp and we reply with prices. GST invoice for offices.',
    eyebrow: 'For Ravipuram offices, shops and clinics',
    h1: 'Restock copier paper, pens, files and tapes for Ravipuram offices',
    lead:
      'Offices, shops and clinics along the southern stretch of MG Road can restock from one list. Send it in a single WhatsApp message and we reply with prices, then pack the order for you to collect.',
    waMessage: 'Hi Stationery Point, we are in Ravipuram. Our restock list: ',
    directionsFrom: 'Ravipuram, Kochi',
    tilesHeading: 'Office and clinic restock from Ravipuram',
    collections: ['copier-paper', 'pens', 'tapes', 'notebooks', 'diaries'],
    rail: 'diaries',
    faqs: [
      {
        q: 'Can a shop on MG Road send one list for the whole month?',
        a: 'Yes. Send the restock list in one WhatsApp message and we reply with a price for each line.',
      },
      {
        q: 'Do you issue a GST invoice for a clinic or a shop?',
        a: 'We issue a GST invoice for office and bulk orders. Add your business name to the list message.',
      },
      {
        q: 'Can files and tapes go on the same order as copier paper?',
        a: 'Yes. Put files, tapes and copier paper on one list. We reply with prices and pack the whole order for collection.',
      },
      {
        q: 'Do we need to know the exact quantity before we send the list?',
        a: 'No. Send the quantities you think you need, and we reply with prices for each line.',
      },
    ],
    related: ['stationery-shop-kadavanthra', 'stationery-shop-thevara'],
    landingLinks: ['office-stationery-kochi', 'corporate-diaries-kochi'],
  },
  {
    slug: 'stationery-shop-jawahar-nagar',
    area: 'Jawahar Nagar',
    navLabel: 'Jawahar Nagar',
    title: 'Jawahar Nagar School Lists, Line by Line | Stationery Point',
    description:
      'Parents in Jawahar Nagar: send the school list as a photo. We price every line and pack it for you to collect in Vyttila. Below MRP, no fixed minimum to ask.',
    eyebrow: 'For Jawahar Nagar parents',
    h1: 'Send the school list as a photo and we pack every line for Jawahar Nagar',
    lead:
      'Parents in Jawahar Nagar can do the whole school list in one go. Take a photo of the list and send it on WhatsApp. We price each line, pack the order, and you collect it from the shop in Vyttila.',
    waMessage: 'Hi Stationery Point, I am a parent in Jawahar Nagar. The school list is attached: ',
    directionsFrom: 'Jawahar Nagar, Kadavanthra, Kochi',
    tilesHeading: 'School lists for Jawahar Nagar families',
    collections: ['school-bags', 'notebooks', 'pens', 'colour-pencils', 'crayons', 'tapes'],
    rail: 'new',
    faqs: [
      {
        q: 'What if the school list is handwritten?',
        a: 'Send a clear photo or PDF of it. You can also type the lines on WhatsApp.',
      },
      {
        q: 'Will you price every line on the list?',
        a: 'Yes. We reply with a price for each line, so you can see the total before you collect.',
      },
      {
        q: 'Can I collect only some of the school items?',
        a: 'Yes. Tell us which lines you want, and we quote and pack only those.',
      },
      {
        q: 'Do you pack school bags as well?',
        a: 'Yes. Add a school bag to the list and we quote it with the rest of the order.',
      },
    ],
    related: ['stationery-shop-kadavanthra', 'stationery-shop-gandhi-nagar'],
    landingLinks: ['school-stationery-kochi', 'art-and-craft-supplies-kochi'],
  },
  {
    slug: 'stationery-shop-gandhi-nagar',
    area: 'Gandhi Nagar',
    navLabel: 'Gandhi Nagar',
    title: 'Home Office Supplies in Gandhi Nagar, Kochi | Stationery Point',
    description:
      'Printer paper, pens, files and whiteboards for home offices and small offices in Gandhi Nagar. 2027 company diaries from 100 pieces. Send your list on WhatsApp.',
    eyebrow: 'For home offices and small offices in Gandhi Nagar',
    h1: 'Printer paper, pens, files and whiteboards for Gandhi Nagar offices',
    lead:
      'Home offices and small offices in Gandhi Nagar can order the basics from one list. Send printer paper, pens, files and whiteboards on WhatsApp, and we reply with prices. 2027 diaries with your company name are also available.',
    waMessage: 'Hi Stationery Point, we run a small office in Gandhi Nagar. Our list: ',
    directionsFrom: 'Gandhi Nagar, Kochi',
    tilesHeading: 'Home office and small office supplies',
    collections: ['copier-paper', 'pens', 'whiteboards', 'notebooks', 'diaries'],
    rail: 'diaries',
    faqs: [
      {
        q: 'Is there a minimum order for printer paper?',
        a: 'There is no fixed minimum to ask. Tell us the quantity and we reply with the price.',
      },
      {
        q: 'Can we add a whiteboard to the same order?',
        a: 'Yes. Add whiteboards and pens to the same message, and we reply with a price for each line.',
      },
      {
        q: 'Can a small office order 2027 diaries?',
        a: 'Yes. Diaries with your company name start at 100 pieces, and the order is ready in about 10 days.',
      },
      {
        q: 'Can a home office get a GST invoice?',
        a: 'Office and bulk orders get a GST invoice. Write the business name on the list.',
      },
    ],
    related: ['stationery-shop-kadavanthra', 'stationery-ravipuram'],
    landingLinks: ['office-stationery-kochi', 'corporate-diaries-kochi'],
  },
  {
    slug: 'stationery-shop-giri-nagar',
    area: 'Giri Nagar',
    navLabel: 'Giri Nagar',
    title: 'Kids Art and Party Return Gifts in Giri Nagar | Stationery Point',
    description:
      'Crayons, colour pencils and craft material for kids in Giri Nagar, plus party return gifts chosen to your budget per head. Send your list on WhatsApp.',
    eyebrow: 'For Giri Nagar families and birthday parties',
    h1: 'Art and craft for kids and return gifts for Giri Nagar parties',
    lead:
      'Children in Giri Nagar can order crayons, colour pencils and craft material for a hobby. Planning a birthday party? Tell us a budget per head and a quantity, and we reply with options and prices.',
    waMessage: 'Hi Stationery Point, I am in Giri Nagar. We need: ',
    directionsFrom: 'Giri Nagar, Kochi',
    tilesHeading: 'Hobbies and party packs from Giri Nagar',
    collections: ['crayons', 'colour-pencils', 'craft-material', 'sketch', 'brushes', 'return-gifts'],
    rail: 'new',
    faqs: [
      {
        q: 'What can my child order for a drawing hobby?',
        a: 'Crayons, colour pencils, sketch material and brushes can all be ordered. Send the list and we reply with a price for each line.',
      },
      {
        q: 'How do you price return gifts for a party?',
        a: 'Tell us a budget per head and the quantity. We reply with options and prices from what the shop carries.',
      },
      {
        q: 'Can I order craft material for a child project?',
        a: 'Yes. Send the list with the craft material, and we reply with prices and pack it for collection.',
      },
      {
        q: 'How do I send the party list?',
        a: 'Message us on WhatsApp with the number of guests and the budget per head. You can also send a photo of a list.',
      },
    ],
    related: ['stationery-shop-kadavanthra', 'stationery-shop-jawahar-nagar'],
    landingLinks: ['art-and-craft-supplies-kochi', 'school-stationery-kochi'],
  },
  {
    slug: 'stationery-shop-ponnurunni',
    area: 'Ponnurunni',
    navLabel: 'Ponnurunni',
    title: 'Family Notebooks and Pens in Ponnurunni | Stationery Point',
    description:
      'Everyday stationery for Ponnurunni homes: notebooks, pens and tapes. Send a quick list on WhatsApp and collect it packed. Below MRP, no fixed minimum to ask.',
    eyebrow: 'For Ponnurunni families and homes',
    h1: 'Everyday notebooks, pens and tapes for Ponnurunni homes',
    lead:
      'For a home top-up, send a quick list on WhatsApp. Notebooks, pens, tapes and the rest of the household stationery are priced line by line, and the order is packed for you to collect.',
    waMessage: 'Hi Stationery Point, I am in Ponnurunni. Home list: ',
    directionsFrom: 'Ponnurunni, Vyttila, Kochi',
    tilesHeading: 'Home top-ups from Ponnurunni',
    collections: ['notebooks', 'pens', 'tapes', 'colour-pencils', 'crayons', 'copier-paper'],
    rail: 'new',
    faqs: [
      {
        q: 'Can I send a small top-up list for the house?',
        a: 'Yes. Send a short list on WhatsApp and we reply with a price for each line.',
      },
      {
        q: 'Is there a minimum for a home order?',
        a: 'No. There is no fixed minimum to ask. Send only the items you need.',
      },
      {
        q: 'Can I send a handwritten list as a photo?',
        a: 'Yes. Photos, PDFs and typed messages are all accepted on WhatsApp.',
      },
      {
        q: 'How do I collect the order?',
        a: 'We reply with prices and pack the order for collection at the shop in Vyttila. Free parking is available.',
      },
    ],
    related: ['stationery-shop-vyttila-nh-bypass', 'stationery-shop-thykoodam'],
    landingLinks: ['school-stationery-kochi', 'art-and-craft-supplies-kochi'],
  },
  {
    slug: 'stationery-shop-thammanam',
    area: 'Thammanam',
    navLabel: 'Thammanam',
    title: 'Tapes, Pens and Paper for Thammanam Firms | Stationery Point',
    description:
      'Tapes, pens, copier paper and notebooks for small shops and businesses in Thammanam. GST invoice for office orders, no fixed minimum to ask. Send your list.',
    eyebrow: 'For Thammanam shops and small businesses',
    h1: 'Supplies for Thammanam shops and small businesses',
    lead:
      'Small shops and local businesses in Thammanam can buy their own supplies from one list: tapes, pens, copier paper and notebooks. Send it on WhatsApp and we reply with prices. Office and bulk orders get a GST invoice.',
    waMessage: 'Hi Stationery Point, we run a small business in Thammanam. Our list: ',
    directionsFrom: 'Thammanam, Kochi',
    tilesHeading: 'Business supplies for Thammanam shops',
    collections: ['tapes', 'pens', 'copier-paper', 'notebooks', 'whiteboards'],
    rail: 'diaries',
    faqs: [
      {
        q: 'Can a shop buy only a few items?',
        a: 'Yes. Send the items you need, and we quote only those lines.',
      },
      {
        q: 'Can the GST invoice be made out to our business name?',
        a: 'Yes. Office and bulk orders get a GST invoice, and you can give your business name in the list.',
      },
      {
        q: 'Can we buy notebooks for our accounts books?',
        a: 'Yes. Send the notebook size and the count you need, and we reply with a price.',
      },
      {
        q: 'Can a shop send its list in a PDF?',
        a: 'Yes. A PDF, a photo or a typed list on WhatsApp is accepted, and we reply with prices.',
      },
    ],
    related: ['stationery-shop-vyttila-nh-bypass', 'stationery-palarivattom'],
    landingLinks: ['office-stationery-kochi', 'corporate-diaries-kochi'],
  },
  {
    slug: 'stationery-shop-janatha-road',
    area: 'Janatha Road',
    navLabel: 'Janatha Road',
    title: 'Stationery Shop on Janatha Road, Vyttila | Stationery Point',
    description:
      'The stationery shop on Janatha Road, Vyttila: school, office and art supplies at Katti Tower, opposite Metro Pillar No. 837. Free parking. Send your list first.',
    eyebrow: 'On Janatha Road, Vyttila',
    h1: 'The stationery shop on Janatha Road: school, office and art supplies',
    lead:
      'Stationery Point is on Jr Janatha Road, at Ground Floor, Katti Tower, Janatha Junction, Vyttila. Walk in, or send your list on WhatsApp first. We carry school, office and art supplies, and pack the order for collection.',
    waMessage: 'Hi Stationery Point, I am on Janatha Road. My list: ',
    directionsFrom: 'Vyttila Junction, Kochi',
    localHeading: 'Finding the shop on Janatha Road',
    routeHeading: 'Getting here',
    tilesHeading: 'Everything the Janatha Road shop carries',
    collections: ['school-bags', 'notebooks', 'copier-paper', 'sketch', 'craft-material', 'diaries'],
    rail: 'new',
    faqs: [
      {
        q: 'How do I find the front door?',
        a: 'Look for Katti Tower at Janatha Junction, opposite Metro Pillar No. 837. The shop is on the ground floor.',
      },
      {
        q: 'Can I walk in without sending a list?',
        a: 'Yes. You can walk in, or send your list on WhatsApp first so we can reply with prices before you come.',
      },
      {
        q: 'Is parking free at the Janatha Road shop?',
        a: 'Yes. There is free parking at the shop.',
      },
      {
        q: 'Do you carry school, office and art supplies together?',
        a: 'Yes. One list can have school stationery, office supplies and art material, and we reply with a price for each line.',
      },
    ],
    related: ['stationery-shop-vyttila-nh-bypass', 'stationery-shop-ponnurunni'],
    landingLinks: ['school-stationery-kochi', 'office-stationery-kochi'],
  },
];

export const areaBySlug = Object.fromEntries(areaPages.map((p) => [p.slug, p]));
