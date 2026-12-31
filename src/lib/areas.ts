// The local pages at /city/<slug>-kharghar/.
// Each area has its own advice, so no two pages read the same. Edit the text here.
export interface Area { name: string; slug: string; intro: string; heading: string; tips: string[] }

const sector = (n: number, rest: Omit<Area, 'name' | 'slug'>): Area => ({ name: `Sector ${n}`, slug: `sector-${n}`, ...rest });

export const areas: Area[] = [
  sector(2, {
    intro: 'Moving into or out of Sector 2? Send us the building name, floor and lift details, and we will quote for packing, loading and transport.',
    heading: 'Measure before moving day',
    tips: ['Measure your largest wardrobe, bed boards, sofa and fridge, then compare them with the lift door and the staircase turns. An item that will not turn on the landing has to be dismantled.', 'Tell us about such pieces when you ask for the quote, so the crew brings the right tools.'],
  }),
  sector(4, {
    intro: 'We pack and move homes from Sector 4 to other parts of Kharghar, Navi Mumbai and other cities.',
    heading: 'Make a room by room list',
    tips: ['Walk through each room and write down the furniture, appliances and a rough count of cartons. Open the lofts and check the balcony, which are easy to forget.', 'A list like this gets you a closer quote than "1 BHK" alone, and you can tick items off at the new address.'],
  }),
  sector(6, {
    intro: 'Shifting a flat in Sector 6 starts with two addresses and a date. We give the price in writing before packing begins.',
    heading: 'Keep one bag with you',
    tips: ['Put property papers, identity documents, jewellery, medicines, chargers and a change of clothes in one bag that does not go on the truck.', 'Pack it the night before and keep it away from the rooms being packed, so nobody boxes it by mistake.'],
  }),
  sector(7, {
    intro: 'Need packers and movers in Sector 7? We handle home shifting, office moves and vehicle transport.',
    heading: 'Get the kitchen ready early',
    tips: ['Start using up frozen food and open packets a week or two ahead. Seal flour, rice and pulses in a second bag, and do not pack half used oil bottles.', 'Gas cylinders cannot travel on the shifting truck. Speak to your distributor about transferring the connection.'],
  }),
  sector(8, {
    intro: 'We move households to and from Sector 8, whether it is a few cartons or a full 3 BHK.',
    heading: 'Moving in the monsoon',
    tips: ['Between June and September, ask for stretch film on the sofa and mattresses, and plastic lining for cartons of books and clothes.', 'Check where the truck can stand under cover, and keep old sheets ready for the floor at the new flat.'],
  }),
  sector(10, {
    intro: 'Our head office is in Sector 10, at Koparkar Apartment on the Mumbai - Satara Highway near Aditya Plant.',
    heading: 'Visit us before you book',
    tips: ['You can come to the office with your item list, ask questions and see who you are dealing with. Call first so that someone is there to meet you.', 'Ask to see how the quote is split between packing, labour, transport and insurance.'],
  }),
  sector(11, {
    intro: 'We shift homes in Sector 11, including packing, dismantling, loading and unloading.',
    heading: 'Society permission and lift',
    tips: ['Ask your society office whether a no objection certificate is needed, which hours shifting is allowed and whether the lift has to be booked.', 'Ask the same questions at the new building. One missing letter can hold a loaded truck at the gate.'],
  }),
  sector(12, {
    intro: 'Planning to move from Sector 12? Tell us the flat size, floor and destination for a written quote.',
    heading: 'Picking the date',
    tips: ['Weekends and the last days of the month fill up first. A mid-month weekday usually gives you more choice of time.', 'If your rent agreement ends on a fixed day, book at least a week ahead.'],
  }),
  sector(15, {
    intro: 'We pack and transport household goods from Sector 15 within Navi Mumbai and beyond.',
    heading: 'Television and appliances',
    tips: ['Photograph the wires behind the television and set top box before unplugging them. Drain the washing machine and empty the fridge a day earlier.', 'AC and water purifier removal needs a technician. Ask whether it is part of your quote.'],
  }),
  sector(18, {
    intro: 'Home and office shifting for Sector 18, with packing material matched to what you own.',
    heading: 'Wardrobes and beds',
    tips: ['Empty the drawers and lockers. Large beds and sliding wardrobes are usually dismantled, with screws kept in a labelled bag for each piece.', 'Tell us if any furniture is made of particle board, as it can weaken when opened and refitted.'],
  }),
  sector(19, {
    intro: 'Moving from Sector 19? We can do the whole job or only the loading and transport.',
    heading: 'Packing some things yourself',
    tips: ['Many people pack clothes and books on their own to save money. Use small cartons for books and write the room name on two sides.', 'Say clearly in advance which items you will pack, so the price covers only the rest.'],
  }),
  sector(20, {
    intro: 'We shift flats, shops and offices in Sector 20.',
    heading: 'Shifting a small office',
    tips: ['Give us the number of seats, computers, servers and file cabinets. Back up data before the move and label each computer with its user.', 'An evening or weekly off shift can keep your working hours free.'],
  }),
  sector(21, {
    intro: 'Packers and movers for Sector 21, for local moves and moves to another city.',
    heading: 'Moving to another city',
    tips: ['Ask for the expected delivery window in writing, along with transit insurance, tolls and any charges at the other end.', 'Keep what you need for the first few days with you, not on the truck.'],
  }),
  sector(34, {
    intro: 'We move homes to and from Sector 34, near our Sector 35E office.',
    heading: 'When the dates do not match',
    tips: ['If you have to leave one flat before the next is ready, your goods can be stored for a few days or months.', 'Tell us the volume and the period, and label the cartons you may need to open early.'],
  }),
  sector(35, {
    intro: 'Our second office is in Sector 35E, at Patel Paradise on CISF Road, Owe Village.',
    heading: 'Taking your car or bike along',
    tips: ['Photograph the vehicle from all sides before handing it over and note existing scratches on the receipt. Keep the registration and insurance copies ready.', 'Remove loose items and keep fuel low.'],
  }),
  {
    name: 'Utsav Chowk', slug: 'utsav-chowk',
    intro: 'We pick up and deliver around Utsav Chowk in Kharghar.',
    heading: 'Truck access near a busy junction',
    tips: ['Tell us where the truck can stop and whether your building lets it come inside the gate. A long carry adds time.', 'An early start helps you load before the roads and lifts get busy.'],
  },
  {
    name: 'Shilp Chowk', slug: 'shilp-chowk',
    intro: 'Shifting near Shilp Chowk? Send us your building name and a landmark along with the destination.',
    heading: 'Labels save time',
    tips: ['Number each carton and write the room on it. Mark the box with kettle, cups, towels and chargers as "Open first".', 'Count the cartons with the crew before the truck leaves and again when it arrives.'],
  },
  {
    name: 'Jalvayu Vihar', slug: 'jalvayu-vihar',
    intro: 'We shift households to and from Jalvayu Vihar, locally and to other cities.',
    heading: 'Transfers on short notice',
    tips: ['If your move comes with a reporting date, share it first and we will plan packing and dispatch around it.', 'Keep an item list with approximate values. It is useful for insurance and for any reimbursement claim.'],
  },
  {
    name: 'Kendriya Vihar', slug: 'kendriya-vihar',
    intro: 'Household shifting for Kendriya Vihar residents, with a written quote before packing.',
    heading: 'Bills and receipts',
    tips: ['If your employer reimburses shifting, ask beforehand what the bill has to show, and tell us while booking.', 'Keep the quote, payment receipts and delivery copy together.'],
  },
  {
    name: 'Hiranandani', slug: 'hiranandani',
    intro: 'We move homes in the Hiranandani area of Kharghar.',
    heading: 'Service lift and move timings',
    tips: ['Check with the building office about the service lift, allowed hours, truck entry and any deposit. Book your slot before confirming the movers.', 'Share those timings with us so the crew arrives with enough time to wrap and load.'],
  },
];

export const areaTitle = (a: Area) => `Packers & Movers ${a.name} Kharghar`;
export const areaPath = (a: Area) => `/city/${a.slug}-kharghar/`;
