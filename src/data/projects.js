/**
 * Project media from AbdelazizS/project-showcase (Hostinger CDN).
 * Copy: i18n `projects.{i18nKey}`. `filterCategory` keys work page filters → `workFilters.{key}`.
 */
export const projects = [
  {
    id: '1',
    slug: 'tmr-real-estate',
    i18nKey: 'tmr',
    filterCategory: 'real_estate',
    image:
      'https://horizons-cdn.hostinger.com/39298be9-360a-47e5-acea-1054c22749bc/11dd3cb54efe533350cf5fa100be6034.jpg',
    technologies: ['Laravel', 'Vue.js', 'MySQL', 'Google Maps API'],
    featured: true,
  },
  {
    id: '2',
    slug: 'union-gate-cleaning',
    i18nKey: 'union',
    filterCategory: 'business',
    image:
      'https://horizons-cdn.hostinger.com/39298be9-360a-47e5-acea-1054c22749bc/00d7711e4645ed27b2d2f1d17f4b08e5.jpg',
    technologies: ['React', 'Node.js', 'Tailwind CSS', 'MongoDB'],
    featured: true,
  },
  {
    id: '3',
    slug: 'angez-freelance-platform',
    i18nKey: 'angez',
    filterCategory: 'platform',
    image:
      'https://horizons-cdn.hostinger.com/39298be9-360a-47e5-acea-1054c22749bc/78ea426ecd5245b4ee0363a44f60ec75.jpg',
    technologies: ['Laravel', 'React', 'MySQL', 'Stripe'],
    featured: true,
  },
  {
    id: '4',
    slug: 'quran-memorizing-center',
    i18nKey: 'quran',
    filterCategory: 'education',
    image:
      'https://horizons-cdn.hostinger.com/39298be9-360a-47e5-acea-1054c22749bc/db9e09f3fa71335f12457c27eae58d87.jpg',
    technologies: ['Vue.js', 'Laravel', 'MySQL'],
    featured: true,
  },
  {
    id: '5',
    slug: 'financial-services',
    i18nKey: 'finance',
    filterCategory: 'finance',
    image:
      'https://horizons-cdn.hostinger.com/39298be9-360a-47e5-acea-1054c22749bc/580ad7ccba83b306316aedb3263ea630.jpg',
    technologies: ['Next.js', 'Node.js', 'PostgreSQL'],
    featured: false,
  },
  {
    id: '6',
    slug: 'travel-agency',
    i18nKey: 'travel',
    filterCategory: 'travel',
    image:
      'https://horizons-cdn.hostinger.com/39298be9-360a-47e5-acea-1054c22749bc/ae4f5516aabd9005d35ae96da9b2794e.jpg',
    technologies: ['React', 'Laravel', 'MySQL', 'i18n'],
    featured: false,
  },
  {
    id: '7',
    slug: 'travelease-admin-dashboard',
    i18nKey: 'travelease',
    filterCategory: 'dashboard',
    image:
      'https://horizons-cdn.hostinger.com/39298be9-360a-47e5-acea-1054c22749bc/84c9fb9fa5a02cca5a16790c22815d0c.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
    featured: false,
  },
]

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug)
}

export function getProjectFilterCategories() {
  const keys = [...new Set(projects.map((p) => p.filterCategory))]
  return keys
}
