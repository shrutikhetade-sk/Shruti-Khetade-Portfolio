// Case study: US HAB CTRL (HAB-CTI) website, UMD iConsultancy, Mar – Nov 2026.
// Sources: Shruti's answers, her Figma files (internal page designs and lo-fi mobile site)
// and the live site at habctrl.info. No people are named.
const IMG = 'case-studies/hab-cti/'

export const habcti = {
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      blocks: [
        { type: 'lead', text: 'Making a maze of federal regulations easier to find, read and search for people working on harmful algal blooms.' },
        {
          type: 'p',
          text: 'US HAB CTRL (Harmful Algal Bloom Control Technologies & Regulatory Logistics) is a website that helps researchers, technology developers and managers work through the laws and permits involved in controlling harmful algal blooms. An earlier UMD team had already built the base site. Our three-person iConsultancy team picked it up in March 2026 to extend it with the pages the client still needed, and after four months one member left, so it was just two of us.',
        },
        {
          type: 'stats',
          items: [
            { value: '~25', label: 'internal pages now built on my page template' },
            { value: '180', label: 'terms in the new glossary I designed' },
            { value: '3', label: 'lo-fi mobile wireframes as the base for the mobile site' },
          ],
        },
        { type: 'h3', text: 'My role' },
        {
          type: 'p',
          text: 'I led our team in stakeholder meetings, turned what the client needed into information architecture, user flows and Figma designs, and presented the designs back to the client. I designed the internal pages, the extra pages the client wanted to add and a lo-fi base for the mobile site, and also the glossary, which was a completely new page. When one of our team members left after four months, I also helped build the site in React, Tailwind CSS and WordPress.',
        },
      ],
    },
    {
      id: 'internal-pages',
      label: 'Internal pages',
      blocks: [
        {
          type: 'p',
          text: 'Most of the site’s content lives on long internal pages about individual laws and permits, like FIFRA or MPRSA. Each one is dense with legal language, agencies, exceptions and links, so people need to be able to see what’s on the page and jump straight to the part they care about.',
        },
        {
          type: 'p',
          text: 'I designed a template for these pages that became the base for every internal page on the site, about 25 of them now. It keeps the same structure from law to law, so once someone has read one page they know where to look on the next.',
        },
        {
          type: 'cards',
          items: [
            { title: 'Breadcrumbs', text: 'Show where the page sits, such as Home › Processing Permits › FIFRA, with a quick way back.' },
            { title: 'On this page', text: 'A left-hand menu lists every section and highlights the one you’re reading, so long pages are easy to scan and jump through.' },
            { title: 'The same sections every time', text: 'Background, Implementing Agency, Regulatory Application, Permits applicable to algaecide use and Contacts, in that order on every law.' },
            { title: 'Follows the design system', text: 'Built on the U.S. Web Design System (USWDS) the earlier team set up, so new pages match the rest of the site and other trusted government sites.' },
          ],
        },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}internal-page-template.webp`, alt: 'Internal page design for the Federal Insecticide, Fungicide, and Rodenticide Act, with breadcrumbs, a dark title banner, an On this page menu on the left and sections for background and implementing agency', caption: 'The internal page template, shown on the FIFRA page.' },
            { src: `${IMG}internal-page-mprsa.webp`, alt: 'Internal page design for the Marine Protection, Research and Sanctuaries Act using the same layout, with background, implementing agency and regulatory application sections', caption: 'The same template on the MPRSA page.' },
          ],
        },
      ],
    },
    {
      id: 'glossary',
      label: 'The glossary',
      blocks: [
        {
          type: 'p',
          text: 'The client wanted one place where people could look up the regulatory terms used across the site. It had to be searchable and alphabetical, with an alphabetized list in a left-hand menu. There was nothing like it on the site, so I designed the page from scratch.',
        },
        {
          type: 'cards',
          items: [
            { title: 'Search', text: 'Search by term or definition, with the number of terms shown right below the box.' },
            { title: 'Browse A to Z', text: 'Letter buttons jump to a letter, and letters with no terms are greyed out so nobody clicks into an empty section.' },
            { title: 'Alphabetized left menu', text: 'Every term listed by letter on the left, with the term you’re reading highlighted.' },
            { title: 'Readable definitions', text: 'Each term is a heading with its definition below, with links to the regulations it comes from.' },
            { title: 'Manageable pages', text: '180 terms shown ten at a time with page numbers and a Return to top link, so the list never turns into one endless scroll.' },
          ],
        },
        { type: 'figure', src: `${IMG}glossary-top.webp`, alt: 'Live glossary page with a search box, 180 terms count, A to Z letter buttons with unused letters greyed out, an alphabetized term list on the left with the current term highlighted, and terms with definitions on the right', caption: 'The live glossary: search, A–Z buttons and the alphabetized left menu.' },
        { type: 'figure', src: `${IMG}glossary-pagination.webp`, alt: 'Bottom of the glossary page with more term definitions, the left menu highlighting the current term, page numbers 1 to 18 and a Return to top link', caption: 'Pagination and Return to top at the end of each page of terms.' },
        {
          type: 'p',
          text: 'The glossary is live at',
          link: { href: 'https://habctrl.info/glossary', label: 'habctrl.info/glossary' },
          after: '.',
        },
      ],
    },
    {
      id: 'mobile',
      label: 'Mobile base',
      blocks: [
        {
          type: 'p',
          text: 'I also put together a lo-fi base for the mobile version of the site, so the team had a starting point for how the desktop layouts should collapse on a phone. On the home page, the laws and permits become stacked lists with collapsible descriptions. On internal pages, the left-hand menu goes away and long sections can be made collapsible instead.',
        },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}mobile-home.webp`, alt: 'Lo-fi mobile wireframe of the home page with a hero, two Laws and Permits lists of logo and title rows, and a Warning and Report list', caption: 'Home: laws and permits as stacked lists.' },
            { src: `${IMG}mobile-about.webp`, alt: 'Lo-fi mobile wireframe of the About page with a hero, mission, partner logos and team photos', caption: 'About: mission, partners and team.' },
            { src: `${IMG}mobile-internal.webp`, alt: 'Lo-fi mobile wireframe of an internal page with breadcrumbs, title, disclaimer and stacked sections, without the left navigation', caption: 'Internal page: no left menu, collapsible sections.' },
          ],
        },
      ],
    },
    {
      id: 'reflection',
      label: 'Reflection',
      blocks: [
        {
          type: 'p',
          text: 'Coming into a project where the base was already built meant my job was less about inventing something new and more about making new pages fit what was there, and also making sure the next person could keep adding pages without redesigning anything. The internal page template is the part I’m proudest of for that reason, since every internal page on the site is built on it now.',
        },
        {
          type: 'p',
          text: 'When a teammate left halfway through, I went back to writing code alongside designing, which was a lot to juggle, but being on both sides helped since I knew exactly what each design would take to build.',
        },
      ],
    },
  ],
}
