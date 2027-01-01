// Photographs of the two editions, from the summit's own Telegram channel, which is where it
// published them, as each edition ran and as it finished. The captions say what the channel said
// about each one and nothing further: nobody is named, no room is named that the channel did not
// name, and no picture is captioned with a claim the post it came from does not make.
//
// The files in public/photos are the channel's images with the summit's branding taken off: the
// logo band at the bottom edge is cropped away, and the purple gradient above it is measured row
// by row and subtracted, so a photograph reads as a photograph beside paper and pine. Nothing
// inside the frame is moved, added or removed.

export type Photo = {
  readonly src: string
  readonly alt: string
  readonly caption: string
  readonly year: number
  readonly shape?: 'wide' | 'tall' | 'square'
  // The picture's own width over its own height, for a frame that must not crop it. A plate
  // fills its frame, so a picture wider than the frame loses its sides, which is fine for a room
  // and not fine for a photograph of a team: two of these cut somebody off at the edge.
  readonly ratio?: number
  // The picture that opens this edition's page, beside its summary. Kept separate from shape,
  // because which picture leads and what shape its frame is are two different questions: the
  // 2026 lead is a landscape room, and asking for it by shape cropped a third of it away.
  readonly lead?: boolean
}

// The Tehran afternoon of 30 October 2026, at Iran Mall. The channel posted it as it ran and
// then once more at the end, saying more than fifty people came.
export const inPerson2026: readonly Photo[] = [
  {
    src: '/photos/in-person-panel.webp',
    alt: 'Three people seated on a low stage with microphones, talking in front of a seated audience, a projection screen behind them',
    caption: 'The panel discussion that closed the afternoon, Iran Mall, Tehran',
    year: 2026,
  },
  {
    src: '/photos/in-person-opening.webp',
    alt: 'A room of seated people facing a presenter standing beside a projection screen, seen through a glass wall',
    caption: 'The afternoon opening, a few minutes after the online sessions had finished',
    ratio: 800 / 643,
    lead: true,
    year: 2026,
  },
  {
    src: '/photos/in-person-group.webp',
    alt: 'About sixty people standing together for a group photograph in front of a MedAI Summit backdrop',
    caption: 'Everyone who came to the Tehran afternoon, photographed at the end of it',
    year: 2026,
  },
  {
    src: '/photos/in-person-room.webp',
    alt: 'A roll-up banner reading MedAI Summit VIP Section beside the entrance to a full room',
    caption: 'The way in, with the room already full behind it',
    year: 2026,
  },
  {
    src: '/photos/in-person-team.webp',
    alt: 'A group of about fifteen people standing together, one of them holding up a tablet showing a person joining remotely',
    caption: 'The organising team at the end of the day, with one member joining on a screen',
    year: 2026,
  },
]

// The three online days of 2026, run out of one room.
export const online2026: readonly Photo[] = [
  {
    src: '/photos/broadcast-desk.webp',
    alt: 'A person working at a laptop at a desk of monitors while another films on a phone',
    caption: 'The desk the three online days were run from',
    year: 2026,
  },
  {
    src: '/photos/crew-screens.webp',
    alt: 'Two people working side by side at laptops, one screen showing a grid of video tiles',
    caption: 'Watching the session grid between talks',
    year: 2026,
  },
  {
    src: '/photos/crew-laptops.webp',
    alt: 'Two people working at laptops in a dim room, a third at a desk behind them',
    caption: 'Late in the second day',
    year: 2026,
  },
  {
    src: '/photos/team-2026.webp',
    ratio: 800 / 378,
    alt: 'About fifteen people standing behind a long desk covered in laptops and cables, looking at the camera',
    caption: 'The team at the end of the first day, photographed where they had worked it',
    year: 2026,
  },
]

// The first edition, online across 30 and 31 October 2025.
export const edition2025Photos: readonly Photo[] = [
  {
    src: '/photos/host-2025.webp',
    alt: 'A person in headphones at a microphone, mid sentence, in an office',
    caption: 'Hosting a session of the first edition',
    lead: true,
    year: 2025,
    shape: 'tall',
  },
  {
    src: '/photos/team-2025.webp',
    alt: 'Eight people standing together in an open plan office, photographed for the first edition',
    caption: 'The team that ran the first edition',
    year: 2025,
  },
  {
    src: '/photos/crew-2025.webp',
    ratio: 800 / 349,
    alt: 'People at desks in an open plan office during the first edition, one smiling at the camera',
    caption: 'The room the first edition was broadcast from',
    year: 2025,
  },
]

// The about page explains what the summit is and who runs it, so it gets the two pictures of
// the work itself rather than of an audience. Neither appears on any other page.
export const aboutPhotos: readonly Photo[] = [
  {
    src: '/photos/broadcast-room.webp',
    alt: 'Three of the crew at a desk of laptops, one standing and leaning in to point at a screen',
    caption: 'A question at the desk, with the rest of the room behind the glass',
    year: 2026,
  },
  {
    src: '/photos/desk-2025.webp',
    alt: 'Two of the crew side by side at their laptops, both looking down at their screens',
    caption: "Two of the first edition's crew at their laptops",
    year: 2025,
    shape: 'tall',
  },
]

// Keyed by edition slug, for the picture that opens an edition page.
export const editionPhotos: Readonly<Record<string, readonly Photo[]>> = {
  '2026': [...inPerson2026, ...online2026],
  '2025': edition2025Photos,
}

export const allPhotos: readonly Photo[] = [
  ...inPerson2026,
  ...online2026,
  ...edition2025Photos,
  ...aboutPhotos,
]
