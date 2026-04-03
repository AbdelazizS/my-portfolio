/** Real contact & social — from AbdelazizS project-showcase */
export const site = {
  name: 'Abdelaziz Elrasheed',
  shortName: 'Abdelaziz',
  email: 'abdelazizelrasheed@gmail.com',
  phone: '+91 733 749 9595',
  phoneTel: '+917337499595',
  /** Public location line (country → state → city) */
  location: 'India, Telangana, Hyderabad',
  social: {
    github: 'https://github.com/AbdelazizS',
    linkedin: 'https://www.linkedin.com/in/abdelaziz-elrasheed-3b1748257/',
  },
  /** Same as /about.jpg (favicon + Open Graph) */
  portraitUrl: '/about.jpg',
  cvPath: '/CV_Abdelaziz_resume.pdf',
}

export function getFormspreeContactUrl() {
  return import.meta.env.VITE_FORMSPREE_CONTACT || ''
}

export function getFormspreeNewsletterUrl() {
  return import.meta.env.VITE_FORMSPREE_NEWSLETTER || ''
}
