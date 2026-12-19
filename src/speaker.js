// Edit this file to update the "About me" slide.
// `logo` is optional and points at a file in public/logos.
export const speaker = {
  name: 'Akash Jaiswal',
  photo: 'img/akash.jpg',
  role: 'AAIF Ambassador',
  handle: '@jaiakash',
  website: 'https://akashjaiswal.com',  // QR code on the About me slide
  highlights: [
    { text: 'Kubeflow maintainer', logo: 'kubeflow.svg' },
    { text: '2× GSoC contributor & 2026 mentor', logo: 'gsoc.svg' },
    { text: 'Speaker & blogger on CNCF, AAIF and more', logo: 'org-cncf.png' },
    { text: 'Engineer at Oracle', logo: 'org-oracle.png' },
  ],
  links: [
    { label: 'GitHub', value: 'github.com/jaiakash' },
    { label: 'Web', value: 'akashjaiswal.com' },
    { label: 'Travel & photography', value: 'instagram.com/a_kashhhhhh_.gallery' },
  ],
}

export const event = {
  name: 'AAIF Hyderabad #2 · AAIF × CNCF',
  date: 'Saturday, 19 December 2026',
  venue: 'Hyderabad',
}

// Co-organizers slide. Set `photo` to a file in public/img (e.g. 'img/jayant.jpg');
// with no photo, the card shows the person's initials.
export const coOrganizers = [
  {
    name: 'Manish Sharma',
    photo: 'img/manish.jpg',
    bio: 'Founder-operator and community builder',
    links: [
      { label: 'LinkedIn', value: 'in/manishi' },
      { label: 'X', value: '@manishi01' },
    ],
  },
  {
    name: 'Jayant Acharya',
    photo: 'img/jayant-portrait.jpg',
    bio: 'Software engineer and community builder',
    links: [
      { label: 'LinkedIn', value: 'in/JayantAcharya' },
      { label: 'GitHub', value: 'jayant99acharya' },
    ],
  },
  {
    name: 'Snehith Allamraju',
    photo: 'img/snehith.jpg',
    bio: 'Senior Director, Data Analytics Operations at Dun & Bradstreet',
    links: [
      { label: 'LinkedIn', value: 'in/snehithallamraju' },
      { label: 'X', value: '@Watrutalkin' },
    ],
  },
  {
    name: 'Sagar Dashora',
    photo: 'img/sagar.jpg',
    bio: 'Engineering lead for enterprise GenAI platforms at JPMorgan Chase',
    links: [{ label: 'LinkedIn', value: 'in/sagar-dashora' }],
  },
]
