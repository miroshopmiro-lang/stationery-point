/*
 * LOCAL FACTS for each area page (10 Dec 2026). Google's spam policy treats area pages that
 * only swap the place name as doorway pages, so each page carries facts that are true of that
 * area alone. Every fact here comes from a source someone opened; the sources are listed in
 * research/area-facts/batch1-3.md. Rules kept: no distances, no travel times, never "nearest"
 * (no source settles which metro station is closer), never claim the shop serves a named school
 * or office. KMRL station spellings: Edapally, Thrippunithura, Thaikoodam, Petta.
 *
 * Plain JS, no imports, so tools/prerender-landing.mjs can read it too.
 */

const SA = 'Janatha Junction is the first junction on S.A. Road after Vyttila Junction, heading towards Kadavanthra.';

export const areaLocal = {
  'stationery-kakkanad-infopark': {
    intro: 'Kakkanad is the district headquarters of Ernakulam and the home of Infopark, the government IT park set up in 2004, alongside SmartCity, the Cochin Special Economic Zone and KINFRA Hi-Tech Park.',
    facts: [
      'Offices in Kakkanad can send the whole month\'s list in one message: copier paper, pens, files and tapes.',
      'The Civil Station in Kakkanad houses the District Collectorate and the RTO office. If you are putting papers together for an office there, we have files, A4 paper and pens.',
      'Schools in Kakkanad include Bhavan\'s Adarsha Vidyalaya, Assisi Vidya Niketan and Christu Jayanthi Public School. Whatever the school, send your child\'s list as a photo.',
    ],
    route: `The Kochi Water Metro runs from Kakkanad to Vyttila. From Vyttila, ${SA} The Kakkanad metro line is still being built.`,
  },
  'stationery-shop-panampilly-nagar': {
    intro: 'Panampilly Nagar was laid out in 1978 as one of Kochi\'s first planned residential colonies. Its offices sit along Main Avenue and near the South Overbridge.',
    facts: [
      'Offices on Main Avenue can send one supply list for paper, pens and files and collect it packed.',
      'The passport office is in Panampilly Nagar. For application paperwork we have A4 paper, files and pens.',
      'Families with children at Panampilly Nagar Govt. HS, or any other school, can send the term\'s list as a photo.',
    ],
    route: 'S.A. Road runs past the South Overbridge, through Kadavanthra Junction and over Elamkulam Bridge to Janatha Junction, where the shop is.',
  },
  'stationery-shop-vyttila-nh-bypass': {
    intro: 'Vyttila Junction is where the NH 66 Kochi Bypass meets S.A. Road, the Vyttila–Petta Road and Thammanam Road. The six-lane Vyttila flyover, opened in 2021, carries the bypass over it.',
    facts: [
      'Driving on the bypass: leave it at Vyttila Junction and take S.A. Road towards Kadavanthra. Janatha Junction is the first junction.',
      'Arriving by bus or boat: Vyttila Mobility Hub, Vyttila metro station and Vyttila water metro station stand together at the junction.',
      'Schools around Vyttila include Toc H Public School, Christ King CGHS and St. Rita\'s HS. Send any school\'s list as a photo.',
    ],
    route: 'We are at Janatha Junction, opposite Metro Pillar No. 837, on the metro line between Vyttila and Elamkulam stations.',
  },
  'stationery-shop-thykoodam': {
    intro: 'Thykoodam has its own Kochi Metro station, Thaikoodam, on the same line as Vyttila and Elamkulam. On OpenStreetMap, Vyttila Janatha Road near Janatha Junction maps to Thykoodam.',
    facts: [
      'By metro: from Thaikoodam, Vyttila is one stop and Elamkulam two, with no change of train.',
      'Thykoodam is one of the neighbourhoods around Vyttila, along with Janatha, Ponnurunni and Kaniampuzha.',
    ],
    route: `From Vyttila Junction, ${SA}`,
  },
  'stationery-shop-maradu': {
    intro: 'Maradu is its own municipality, formed in 2010, with its office at Kundannoor, where NH 66, NH 85 and NH 966 B meet under a six-lane flyover.',
    facts: [
      'Schools in Maradu include Mangayil Govt. VHSS (state) and Gregorian Public School (CBSE). Whatever the school, send your list as a photo.',
      'The Thalappoli at Maradu Kottaram Bhagavathy Temple is the big local festival. For return gifts at a family function, send the count and budget on WhatsApp.',
    ],
    route: `From Kundannoor, the NH 66 Kochi Bypass runs north to Vyttila Junction. ${SA}`,
  },
  'stationery-shop-petta': {
    intro: 'Petta has its own Kochi Metro station, and the Vyttila–Petta Road links it to Vyttila Junction.',
    facts: [
      'By metro: from Petta, Vyttila is two stops and Elamkulam three, on the same line.',
      'The line now runs on past Petta to SN Junction (opened 2022) and Thrippunithura (2024), so the same train brings you in from either side.',
    ],
    route: `By road, the Vyttila–Petta Road meets the bypass at Vyttila Junction. ${SA}`,
  },
  'stationery-shop-vennala': {
    intro: 'Vennala is a Kochi Corporation ward, once its own panchayat, that grew into a residential area of homes and flats.',
    facts: [
      'Families with children at Vennala Govt. HSS, or any other school, can send the term\'s list as a photo.',
      'Ernakulam Medical Centre is in Vennala. Any clinic or office can send one list for paper, pens and tapes.',
      'Vennala has the Vennala Mahadeva temple and St. Mathews Church. For return gifts at a family function, send the count and budget on WhatsApp.',
    ],
    route: `Vennala has no metro station. Come down the NH 66 bypass to Vyttila Junction. ${SA}`,
  },
  'stationery-shop-eroor': {
    intro: 'Eroor is a suburb that is part of Thrippunithura Municipality.',
    facts: [
      'Bhavans Vidya Mandir in Eroor West teaches CBSE from nursery to Class 12. Whatever your child\'s school or class, send the list as a photo.',
      'Eroor has several temples, including Sree Puthankulangara Siva Temple, Maramkulangara Sreekrishna Temple and Pishari Kovil Bhagavathi Temple. For return gifts at a family function, send the count and budget on WhatsApp.',
    ],
    route: `Head for Vyttila Junction. ${SA}`,
  },
  'stationery-palarivattom': {
    intro: 'Palarivattom is a residential and commercial neighbourhood with its own metro station and the rebuilt flyover at Pipeline Junction on the NH 66 bypass.',
    facts: [
      'By metro: from Palarivattom, stay on the same line to Elamkulam or Vyttila. No change of train.',
      'Renai Medicity is in Palarivattom. Any clinic or office can send one list for paper, pens and tapes.',
      'Homes and offices share the neighbourhood, so send either a school list or an office list.',
    ],
    route: `By road, the NH 66 bypass runs from Palarivattom down to Vyttila Junction. ${SA}`,
  },
  'stationery-edappally': {
    intro: 'Edappally is the north end of the NH 66 Kochi Bypass and one of the city\'s big shopping districts, with LuLu Mall, Oberon Mall and Grand Mall.',
    facts: [
      'By metro: from Edapally station, stay on the same line to Elamkulam or Vyttila. No change of train.',
      'Schools in Edappally include Campion School, St. George\'s Boys\' High School, St. Pius\' Girls\' High School and Al Ameen Public School. Send any school\'s list as a photo.',
    ],
    route: `By road, the Kochi Bypass runs straight from Edappally to Vyttila Junction. ${SA}`,
  },
  'art-supplies-thripunithura': {
    intro: 'Thrippunithura was the capital of the Kingdom of Cochin, home to Hill Palace and the Sree Poornathrayeesa Temple, and today it is the end of the Kochi Metro line.',
    facts: [
      'RLV College of Music and Fine Arts is in Thrippunithura. Art students from any college can send one list for sketchbooks, brushes and colours.',
      'Vrishchikoltsavam at Sree Poornathrayeesa Temple is the town\'s big festival. For return gifts at a family function, send the count and budget on WhatsApp.',
      'Schools here run from Chinmaya Vidyalaya and The Choice School to the government Sanskrit, boys\' and girls\' high schools. Send any list as a photo.',
    ],
    route: 'From Thrippunithura station, the metro runs through SN Junction, Vadakkekotta, Petta and Thaikoodam to Vyttila, then Elamkulam. The shop is at Janatha Junction, opposite Metro Pillar No. 837, between those two stations.',
  },
  'stationery-shop-chambakkara': {
    intro: 'Chambakkara (also spelt Champakkara) is known for its fish market, one of the oldest in the city, with backwaters on three sides.',
    facts: [
      'Kochi Metro built bridges over the Chambakkara Canal for its Thaikoodam to Petta stretch, on the same line that stops at Vyttila and Elamkulam.',
    ],
    route: `From Vyttila Junction, ${SA}`,
  },
  'stationery-shop-kadavanthra': {
    intro: 'Kadavanthra Junction is one of the busiest in Kochi, and S.A. Road runs straight from it, over Elamkulam Bridge, to Janatha Junction.',
    facts: [
      'By metro: from Kadavanthra station, Elamkulam is one stop and Vyttila two.',
      'Offices in Kadavanthra include the GCDA headquarters, KSEB, BSNL and the Kadavanthra Post Office. Whichever office you work in, send one list for paper, pens and tapes.',
      'Schools here include Kendriya Vidyalaya and Bhavans Vidya Mandir. Whatever the school, send the list as a photo.',
    ],
    route: 'By road, stay on S.A. Road from Kadavanthra Junction, over Elamkulam Bridge. Janatha Junction is the next junction.',
  },
  'stationery-shop-poonithura': {
    intro: 'Poonithura is a Kochi Corporation ward, separated from Thrippunithura by the Poorna River. Vyttila Mobility Hub sits between Kaniyampuzha Road and the Poonithura Village Office.',
    facts: [
      'The Poonithura Sree Krishna Swamy Temple holds Ashtamirohini and the eight-day Para Utsavam in Kumbham. For return gifts at a family function, send the count and budget on WhatsApp.',
    ],
    route: `From the Mobility Hub side, cross Vyttila Junction onto S.A. Road. ${SA}`,
  },
  'stationery-shop-thevara': {
    intro: 'Thevara is a quiet waterfront area and the home of Sacred Heart College, founded in 1944.',
    facts: [
      'College students in Thevara can send assignment and project lists: pens, notebooks, sketch and craft material.',
      'The Kerala Urban Road Transport Corporation has its headquarters in Thevara. Whichever office you work in, send one list for paper, pens and tapes.',
    ],
    route: `From Thevara, the road through Kundannoor joins the Kochi Bypass, which runs to Vyttila Junction. ${SA}`,
  },
  'stationery-ravipuram': {
    intro: 'Ravipuram is a downtown ward on M.G. Road, south of S.A. Road, beside Cochin Shipyard, with landmarks like Atlantis Junction.',
    facts: [
      'The VFS Global visa application centre is in Ravipuram. For an application pack we have A4 paper, files and pens.',
      'Offices around Cochin Shipyard and M.G. Road can send one office list and collect it packed.',
    ],
    route: 'S.A. Road starts at M.G. Road and runs east through Kadavanthra and over Elamkulam Bridge to Janatha Junction, where the shop is.',
  },
  'stationery-shop-jawahar-nagar': {
    intro: 'Jawahar Nagar is one of Kadavanthra\'s housing colonies, alongside Panampilly Nagar, Giri Nagar and Gandhi Nagar.',
    facts: [
      'By metro: from Kadavanthra station, Elamkulam is one stop and Vyttila two.',
    ],
    route: 'From Kadavanthra Junction, take S.A. Road over Elamkulam Bridge. Janatha Junction is the next junction.',
  },
  'stationery-shop-gandhi-nagar': {
    intro: 'Gandhi Nagar is the planned colony the Greater Cochin Development Authority built by the end of the 1970s, the one behind the film Gandhinagar 2nd Street.',
    facts: [
      'Kendriya Vidyalaya Ernakulam has been on its Gandhinagar campus since 1970. Whatever the school, send the class list as a photo.',
      'The colony holds the head offices of Supplyco and Consumerfed and the Pollution Control Board office. Whichever office you work in, send one list for paper, pens and tapes.',
    ],
    route: 'Gandhi Nagar branches off S.A. Road. Follow S.A. Road east over Elamkulam Bridge to Janatha Junction.',
  },
  'stationery-shop-giri-nagar': {
    intro: 'Giri Nagar is a Kadavanthra housing colony, home to Bhavan\'s Vidya Mandir, Girinagar, a CBSE school founded in 1977.',
    facts: [
      'Bhavan\'s Girinagar teaches Class I to XII. Whatever the school or class, send the list as a photo.',
      'By metro: from Kadavanthra station, Elamkulam is one stop and Vyttila two.',
    ],
    route: 'Giri Nagar branches off S.A. Road. Follow S.A. Road east over Elamkulam Bridge to Janatha Junction.',
  },
  'stationery-shop-ponnurunni': {
    intro: 'Ponnurunni is one of the neighbourhoods around Vyttila, with Janatha, Thykoodam and Kaniampuzha, on the Palarivattom–Vyttila road.',
    facts: [
      'Schools here include C.K.C Girls High School and St. Rita\'s High School. Whatever the school, send the list as a photo.',
      'Ponnurunni has the Sree Narayaneshwaram Temple and the Ignatious Noorono Jacobite Church. For return gifts at a family function, send the count and budget on WhatsApp.',
    ],
    route: `Follow the Palarivattom–Vyttila road to Vyttila Junction. ${SA}`,
  },
  'stationery-shop-thammanam': {
    intro: 'Thammanam sits between Palarivattom and Vyttila, a residential ward of colonies and flats, and Thammanam Road runs into Vyttila Junction.',
    facts: [
      'Nalanda Public School in Thammanam is CBSE affiliated to senior secondary. Whatever the school, send the list as a photo.',
      'A church, a temple and a mosque stand close together in Thammanam. For return gifts at a family function or event, send the count and budget on WhatsApp.',
    ],
    route: `Thammanam Road is one of the four roads that meet at Vyttila Junction. ${SA}`,
  },
  'stationery-shop-janatha-road': {
    intro: 'Janatha Junction is the first junction on S.A. Road (സഹോദരൻ അയ്യപ്പൻ റോഡ്) west of Vyttila Junction, before Elamkulam Bridge. Junior Janatha Road runs off it, and that is where the shop is.',
    facts: [
      'Find the door: Ground Floor, Katti Tower, Jr Janatha Road, opposite Kochi Metro Pillar No. 837. In Kochi the metro pillar number works as an address.',
      'By metro: get off at Elamkulam or Vyttila. The shop is on the stretch of line between them.',
      'By bus or boat: Vyttila Mobility Hub, Vyttila metro station and the water metro stop stand together at Vyttila Junction. From there, take S.A. Road towards Kadavanthra.',
    ],
    route: 'Free parking is available at the shop.',
  },
};
