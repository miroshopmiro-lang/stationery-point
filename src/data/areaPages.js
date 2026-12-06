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
        a: 'Brustro, Camlin, Faber-Castell, Doms and more. If you need something specific, ask on WhatsApp first.',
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
    area: 'the NH Bypass, Vyttila',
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
    collections: ['notebooks', 'pens', 'school', 'colour-pencils', 'tapes', 'school-bags'],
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
    collections: ['school', 'notebooks', 'craft-material', 'return-gifts', 'crayons', 'art', 'school-bags'],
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
    collections: ['school', 'office', 'copier-paper', 'pens', 'notebooks', 'diaries'],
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
        a: 'Delivery is for corporate orders only (T&C apply). Home and school orders are collected from the shop.',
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
    collections: ['school', 'office', 'pens', 'notebooks', 'tapes', 'copier-paper'],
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
    collections: ['school', 'notebooks', 'school-bags', 'colour-pencils', 'crayons', 'pens'],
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
        a: 'Camlin, Faber-Castell, Doms and Brustro. If the school names a brand, write it in your message.',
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
    collections: ['office', 'copier-paper', 'pens', 'diaries', 'tapes', 'whiteboards', 'notebooks'],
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
    collections: ['copier-paper', 'office', 'whiteboards', 'tapes', 'pens', 'notebooks', 'diaries'],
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
      'Brushes, sketchbooks, colours and craft material for Thripunithura painters, art students and hobbyists. Brustro, Camlin, Faber-Castell and Doms, below MRP.',
    eyebrow: 'For Thripunithura artists and hobbyists',
    h1: 'Art supplies for painters, students and hobbyists in Thripunithura',
    lead:
      'Painters, art students and hobbyists in Thripunithura can shop brushes, sketchbooks, colours and craft material from our Vyttila shop. If you need one specific item, ask on WhatsApp before you travel.',
    waMessage: 'Hi Stationery Point, I am in Thripunithura. My list: ',
    directionsFrom: 'Thripunithura, Kochi',
    tilesHeading: 'Art and craft ordered by Thripunithura hobbyists',
    collections: ['art', 'brushes', 'sketch', 'colour-pencils', 'craft-material', 'crayons'],
    rail: 'new',
    faqs: [
      {
        q: 'What art brands can I find here?',
        a: 'Brustro, Camlin, Faber-Castell and Doms. For a specific brand or item, ask on WhatsApp first.',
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
    collections: ['pens', 'notebooks', 'return-gifts', 'tapes', 'school', 'crayons'],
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
    collections: ['office', 'copier-paper', 'pens', 'school', 'notebooks', 'diaries'],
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
        a: 'Diaries with your company name start at 100 pieces and take about 10 days. Everything else has no fixed minimum.',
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
    collections: ['school', 'pens', 'notebooks', 'craft-material', 'colour-pencils', 'sketch', 'brushes'],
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
];

export const areaBySlug = Object.fromEntries(areaPages.map((p) => [p.slug, p]));
