export type Testimonial = {
  id: string
  quote: string
  name: string
  /** Détail léger (sans donner trop d’infos perso). */
  context: string
  /** Mention courte optionnelle (prestation ou expérience). */
  highlight?: string
}

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: 't1',
    quote:
      'Pose BIAB impeccable, cuticules soignées à la russe comme je voulais. Le résultat tient plusieurs semaines et reste naturel sous la lumière.',
    name: 'Yasmine K.',
    context: 'Clientèle Agdal, Rabat',
    highlight: 'BIAB russes',
  },
  {
    id: 't2',
    quote:
      'Une French d’une netteté fou — finitions au millimètre. L’ambiance du salon est calme, très pro, et les délais sont bien expliqués en amont.',
    name: 'Leïla B.',
    context: 'Régulière depuis 2025',
    highlight: 'French & nail art',
  },
  {
    id: 't3',
    quote:
      'Première fois en gel sculpté almond : conseils précis sur la forme et la résistance au quotidien. Je reviens systématiquement pour mes retouches.',
    name: 'Imane',
    context: 'Travail à quelques pas du salon',
    highlight: 'Pose sculptée',
  },
  {
    id: 't4',
    quote:
      'Accueil chaleureux, hygiène au top et regard sur les proportions des mains très pointu. Une adresse sérieuse dans le quartier.',
    name: 'Salma El M.',
    context: 'Rabat Agdal',
  },
]
