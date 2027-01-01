// The newsletter. Single source of truth for news items. To add a story, append
// an entry to `news` (ordering by date is handled for you). An item with a `body`
// gets its own page at /news/<slug>; an item with an `href` links out instead.
// Set `image` to the src of a photograph already described in ./photos, so its
// alt text and caption come from there rather than being retyped here.

import { site } from './site'

export interface NewsItem {
  slug: string
  title: string
  date: string // ISO date, e.g. '2025-11-03'
  category: 'Announcement' | 'Recap' | 'Highlight' | 'Community'
  excerpt: string
  image?: string
  href?: string
  body?: string[]
  featured?: boolean
}

export const news: NewsItem[] = [
  {
    slug: 'second-edition-on-the-record',
    title: 'The second edition is now on the record',
    date: '2027-01-01',
    category: 'Recap',
    image: '/photos/broadcast-desk.webp',
    excerpt:
      'Three days, 32 talks, 36 speakers, 449 people registered, and one afternoon in a room in Tehran. What happened, and what is public.',
    featured: true,
    body: [
      'The second MedAI Summit ran from 28 to 30 October 2026, online across three days, with an in person afternoon in Tehran on the last of them. It carried 32 talks given by 36 speakers. 449 people registered, and 490 certificates were issued to participants, speakers and the organising team.',
      'Speakers came from Mayo Clinic, Stanford University School of Medicine, Karolinska Institute, University College London Hospitals, St. Jude Children\'s Research Hospital, the universities of Oslo, Bern, Alberta and British Columbia, and several Iranian medical universities. The programme ran from trustworthy imaging AI and computational pathology to surgical robotics, antibody design, glaucoma care and dermatology, and what it takes to turn a research idea into something people use.',
      'Registrations recorded people in Iran, Pakistan, Germany, Turkey, Qatar, Egypt, Ghana and Afghanistan. That is a floor rather than a total, because thirty five of the paid registrations on the Persian site left the country field empty.',
      'The talks were recorded and sold as private access rather than published, and that access closed with the summit\'s own sites in December 2026. What survives is the record: the full programme, every speaker and every talk, and the committees, all on the second edition page.',
      'This entry was written for the archive in January 2027. The summit posted as the edition ran, on its own site and its channel, but it never wrote the edition up before its site closed.',
    ],
  },
  {
    slug: 'tehran-afternoon-2026',
    title: 'The second edition met in a room in Tehran',
    date: '2027-01-01',
    category: 'Highlight',
    image: '/photos/in-person-room.webp',
    excerpt:
      'On the last afternoon the summit came off the screen and into Iran Mall, from three in the afternoon until half past seven.',
    body: [
      'The online sessions of the second edition finished on 30 October 2026, and the summit moved into a room at Iran Mall in Tehran from 15:00 to 19:30. It was the only part of either edition that happened in person.',
      'The channel posted from the room as the afternoon ran, and once more at the end, saying more than fifty people came. The photographs show it opening a few minutes after the last online session, a panel closing it, and everyone who came standing together at the end.',
      'The afternoon was carried on the Persian programme as an annotation rather than as a list of sessions, so the archive does not know which talks were given in the room. What it has is the place, the hours, and the pictures.',
      'This entry was written for the archive in January 2027, from the programme and from the photographs the channel posted at the time.',
    ],
  },
  {
    slug: 'first-edition-on-the-record',
    title: 'The first MedAI Summit is now on the record',
    date: '2025-11-03',
    category: 'Recap',
    image: '/photos/team-2025.webp',
    excerpt:
      'Two days, more than 500 people from four countries, and 16 talks on how AI is really used in medicine. Here is what happened, and where to watch it.',
    body: [
      'The first MedAI Summit ran online on 30 and 31 October 2025. More than 500 people from Iran, Colombia, India and Tajikistan joined 16 talks and workshops over the two days, close to 9,000 person-hours of attention.',
      'Speakers came from Mayo Clinic, the World Health Organization, the Icahn School of Medicine at Mount Sinai, Tehran University of Medical Sciences and other institutions. The program ran from uncertainty in radiology AI and agentic AI, to early detection of cardiovascular disease, AI in dentistry, a multicenter pancreatic cancer data pipeline, and the ethics and safety of medical data.',
      'Every session was recorded and subtitled in English. All sixteen are now public on the summit\'s YouTube channel, so a talk can be watched, or sent to a colleague, without asking anyone.',
    ],
  },
  {
    slug: 'recordings-available',
    title: 'Every talk from the first edition is public',
    date: '2025-11-10',
    category: 'Announcement',
    image: '/photos/host-2025.webp',
    excerpt:
      "All 16 talks and workshops are recorded, subtitled in English, and open on the summit's YouTube channel.",
    href: site.youtube,
  },
  // These three cards used to link to the summit's own Telegram posts. Each of
  // those is a long Persian piece written to trail the talk before it was given,
  // so an English reader following an English headline landed somewhere they
  // could not read, about something that had not happened yet. The archive now
  // holds a page for each of these talks with the recording on it, which is both
  // readable and the thing the card is actually about.
  {
    slug: 'radiology-uncertainty',
    title: 'What a radiology model does not know',
    date: '2025-10-31',
    category: 'Highlight',
    excerpt:
      'Dr. Shahriar Faghani of Mayo Clinic on measuring the uncertainty of an imaging model, and why the measurement is the part that matters in a reading room.',
    href: '/editions/2025/shahriar-faghani',
  },
  {
    slug: 'cardiovascular-early-detection',
    title: 'AI for early detection of cardiovascular disease',
    date: '2025-10-31',
    category: 'Highlight',
    excerpt:
      'Dr. Ali Bozorgi of Tehran University of Medical Sciences on catching heart disease earlier, and what an ordinary ECG turns out to carry.',
    href: '/editions/2025/ali-bozorgi',
  },
  {
    slug: 'ethics-of-medical-data',
    title: 'The ethics and safety of medical data',
    date: '2025-10-30',
    category: 'Highlight',
    excerpt:
      'Dr. Ehsan Saraee on what responsible use of clinical data looks like as models move closer to the bedside.',
    href: '/editions/2025/ehsan-saraee',
  },
]

/**
 * News, newest first.
 *
 * The comparator returns 0 for equal dates rather than -1 in both directions:
 * two items share 30 October 2026 and two share 31 October 2025, and a
 * comparator that is inconsistent on a tie leaves their order to the engine.
 */
export const sortedNews = [...news].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))

/** The lead story: the item marked featured, or the newest one. */
export const featuredNews = sortedNews.find((n) => n.featured) ?? sortedNews[0]

/** Everything except the lead story, newest first. */
export const restNews = sortedNews.filter((n) => n !== featuredNews)

export const getNews = (slug: string) => news.find((n) => n.slug === slug)
