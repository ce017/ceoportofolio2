// Reviews clients left on my Roport profile (roport.lol/ceo2000_8).
// Roport has no public API, so these are copied across by hand, keep them
// word for word, and update the summary if the profile's rating changes.

export const ROPORT_PROFILE = 'https://roport.lol/ceo2000_8'

export interface Review {
  author: string
  /** Relative age as Roport shows it. */
  when: string
  quality: number
  communication: number
  delivery: number
  body: string
  /** The job it came from, when the review is tied to a paid commission. */
  job?: string
}

export const reviewSummary = {
  rating: 5.0,
  count: 2,
  quality: 5.0,
  communication: 5.0,
  delivery: 5.0,
}

export const reviews: Review[] = [
  {
    author: 'ethan',
    when: '3 months ago',
    quality: 5,
    communication: 5,
    delivery: 5,
    body: "I liked how responsive and fast ceo2000_8 worked. When I asked for a revision, he instantly got onto it and delivered with fast, and high quality results. If I ever need more SFX, this is the guy I'll be contacting.",
  },
  {
    author: 'Mydzl',
    when: 'October 2026',
    quality: 5,
    communication: 5,
    delivery: 5,
    body: 'great quality easy to communicate',
    job: 'Assets for game gifts and bench presses, paid through Roport',
  },
]
