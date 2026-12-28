// Case study: Maryland Museum of Natural Sciences (MMNS) website redesign and rebrand.
// UMD iConsultancy capstone (INST755 & INST756), Nov 2026 – May 2027. Still in progress.
// Sources: the team's scope of work, project plan, research plan, focus group notes,
// interpretation session notes and the Fall 2026 final client meeting deck.
// Participants are kept anonymous and described by role only.

const IMG = 'case-studies/mmns/'

export const mmns = {
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      blocks: [
        { type: 'lead', text: 'A newly named state museum, run mostly by volunteers, with a website that still tells its old story.' },
        { type: 'figure', src: `${IMG}team-with-museum.webp`, alt: 'Our UMD team with our point of contact at MMNS, standing in front of the Maryland Museum of Natural Sciences sign', caption: 'Our team with our point of contact at the museum, on our field trip in December.' },
        {
          type: 'p',
          text: 'The Maryland Museum of Natural Sciences (MMNS) is the public museum and education hub of the Natural History Society of Maryland, founded in 1929. In 2026 the State of Maryland designated it as the official Maryland Museum of Natural Sciences. The website still reflects the old brand and design, and the museum’s webmaster is at capacity, so our six-person UMD iConsultancy team is helping the museum evaluate and redesign the site and carry the new name across it.',
        },
        {
          type: 'stats',
          items: [
            { value: '7', label: 'month project, Nov 2026 – May 2027' },
            { value: '7', label: 'remote usability interviews with external users' },
            { value: '1', label: 'in-person focus group with museum staff and volunteers' },
            { value: '8', label: 'interpretation sessions so far' },
          ],
        },
        { type: 'h3', text: 'My role' },
        {
          type: 'p',
          text: 'I’m one of the three researchers on the team, alongside a project manager and two research leads. I ran the usability interview with the entomology researcher, wrote his interview guide, and rotated through note-taker, moderator, modeler and facilitator roles across our interpretation sessions. At the focus group I took notes and recorded the session.',
        },
        {
          type: 'p',
          text: 'This is an ongoing capstone project. The Fall semester covered research and analysis, and the Spring semester moves into ideation, prototyping, testing and a design system. This page will keep growing as the project does.',
        },
      ],
    },
    {
      id: 'problem',
      label: 'The challenge',
      blocks: [
        {
          type: 'p',
          text: 'The museum’s website has to work for very different people: visitors planning a trip, club members and volunteers, teachers and researchers, and funders. It also has to carry a new identity and support the museum’s goal of becoming a statewide clearinghouse for natural history resources.',
        },
        {
          type: 'cards',
          items: [
            { title: 'A consistent digital identity', text: 'Reflect the name change and bring MMNS to the same level of presence as other state museums.' },
            { title: 'Usability and accessibility', text: 'Make navigation, content and key tasks easier for every kind of user.' },
            { title: 'A statewide clearinghouse', text: 'Support the site as a directory for natural history resources and digital collections across Maryland.' },
            { title: 'Many audiences', text: 'Serve the general public, club members and volunteers, educational and research institutions, and funders.' },
          ],
        },
        {
          type: 'questions',
          title: 'Research questions',
          items: [
            'How might we learn how different users interact with the current MMNS website?',
            'How might we redesign the site so each type of user can navigate it and reach what they came for?',
            'How might we give MMNS a consistent digital identity that reflects its new name and its role as a statewide clearinghouse?',
          ],
        },
      ],
    },
    {
      id: 'research',
      label: 'Research',
      blocks: [
        {
          type: 'steps',
          items: [
            { title: 'Kickoff and requirements', text: 'Met the museum to understand its mission, users, current systems and goals for the project.' },
            { title: 'Background and comparative research', text: 'Studied the museum and compared its site with the Smithsonian National Museum of Natural History, the American Museum of Natural History and the Natural History Museum in London.' },
            { title: 'Survey', text: 'Ran a Qualtrics survey and a pre-interview screener to learn about users and recruit participants.' },
            { title: 'Internal focus group', text: 'Held an in-person focus group with staff, board members and volunteers during a field trip to the museum.' },
            { title: 'Usability interviews', text: 'Ran remote, semi-structured usability interviews with think-aloud tasks tailored to each user type.' },
            { title: 'Interpretation sessions', text: 'Debriefed each session as a team soon after it happened, turning notes into numbered insights.' },
          ],
        },
        { type: 'figure', src: `${IMG}comparative-analysis.webp`, alt: 'Miro board comparing the Smithsonian National Museum of Natural History, the American Museum of Natural History and the Natural History Museum, London by mission, audience, digital archives, directory services and site screenshots', caption: 'Our comparative analysis in Miro: mission, audiences, digital archives and directory services of three major natural history museums.' },
        { type: 'figure', src: `${IMG}museum-tour.webp`, alt: 'Our point of contact walking me through a gallery of globes and maps showing how Maryland’s land formed over time', caption: 'Touring the museum during our field trip, the same day as our focus group with staff and volunteers.' },
        { type: 'h3', text: 'Who we talked to' },
        {
          type: 'p',
          text: 'We planned our sample around the museum’s user groups, aiming for a mix of people who visit the site often, people who have visited it once and people who have never seen it. The museum shared contacts, and we also recruited our own participants so the pool wasn’t only from the museum’s network.',
        },
        {
          type: 'list',
          items: [
            'General public visitors planning a trip',
            'Volunteers and club members, including a club leader and a newer volunteer',
            'An entomology researcher who borrows specimens from museums',
            'A teacher planning a class visit',
            'Internal staff, board members and long-time volunteers in the focus group',
          ],
        },
        { type: 'h3', text: 'How the usability sessions worked' },
        {
          type: 'p',
          text: 'Each session started with questions about the participant’s background and how they use museum websites. Then they shared their screen, gave first impressions of the homepage without clicking, and worked through tasks written for their user type while thinking aloud. A visitor looked for hours, parking and exhibits. A volunteer found how to apply for a program. A club member tried to join the fossil club. A researcher looked for how to access the physical and digital collections. We timed each task and noted whether it succeeded, then closed with questions about the hardest and easiest parts.',
        },
        { type: 'h3', text: 'Interpretation sessions' },
        {
          type: 'p',
          text: 'After each interview the whole team met for an interpretation session, with set roles: facilitator, moderator, two note-takers, a modeler and the person who ran the interview. Every observation became a numbered note, which gives us a traceable set of insights for affinity mapping in the Spring. We treated the focus group as one internal voice that adds to what we heard from external users.',
        },
      ],
    },
    {
      id: 'findings',
      label: 'Early findings',
      blocks: [
        {
          type: 'p',
          text: 'We haven’t done affinity mapping yet, so these are early patterns that came up again and again across sessions, not final themes.',
        },
        {
          type: 'cards',
          items: [
            { title: 'Exhibits are hard to find', text: 'Visitors looked for exhibits under Collections or the calendar. Several wanted a preview of what they would see inside, and clear permanent and visiting exhibit sections.' },
            { title: 'Pictures that look clickable but aren’t', text: 'Almost every participant tried to click the collection images. Researchers expected them to lead into a database like other museum sites.' },
            { title: 'The calendar is overwhelming', text: 'Grey boxes didn’t look clickable, the checkbox filters felt cluttered and didn’t always match event topics, and timing information sometimes conflicted with the listed hours.' },
            { title: 'Walls of text', text: 'Volunteer and club pages were described as wordy and repetitive, and it wasn’t clear what happens after submitting the volunteer form.' },
            { title: 'Joining a club is unclear', text: 'Even a current club member couldn’t find how to join another club from the site, because general membership comes first and the flow isn’t explained.' },
            { title: 'Two names, one museum', text: 'Staff pointed out that the museum operates under two names and its donation and membership flows jump between separate systems, which breaks the experience.' },
          ],
        },
        { type: 'h3', text: 'What staff want the site to do' },
        {
          type: 'list',
          items: [
            'Show the full range of programs, tailored to students, educators, researchers and visitors',
            'Lead people based on why they came: visit, volunteer, donate or attend an event',
            'Offer a clear, easy donation path and recognize donors and sponsors',
            'Make the research collections and digital databases more visible to researchers',
            'Put basics like hours and upcoming events on the homepage',
          ],
        },
        { type: 'h3', text: 'What already works' },
        {
          type: 'p',
          text: 'People liked the clean layout, the high contrast and the photos, and most could find hours and directions quickly. The museum’s strength also came through: visitors and staff described it as a manageable size where you can stand shoulder to shoulder with passionate experts, and that’s something the new site should capture.',
        },
      ],
    },
    {
      id: 'next',
      label: 'What’s next',
      blocks: [
        {
          type: 'p',
          text: 'In the Spring semester we finish synthesis and move into design, keeping our recommendations realistic for a small, volunteer-run team.',
        },
        {
          type: 'steps',
          items: [
            { title: 'Synthesis', text: 'Affinity mapping across the interviews, focus group and survey, then personas and journey maps.' },
            { title: 'Technical assessment', text: 'Review the current WordPress site and the third-party tools it relies on, and document pain points so recommendations fit the existing setup.' },
            { title: 'Branding and messaging', text: 'Shape the story the museum wants to tell under its new name, carried through the website.' },
            { title: 'Design and testing', text: 'Low-fidelity wireframes, then interactive prototypes tested with users and stakeholders.' },
            { title: 'Design system and handoff', text: 'A design system, high-fidelity prototypes and a final research and recommendations report in May 2027.' },
          ],
        },
      ],
    },
    {
      id: 'reflection',
      label: 'Reflection so far',
      blocks: [
        {
          type: 'p',
          text: 'Our project started about two months late, so the Fall was a sprint to get research done, and also a lesson in being flexible since recruiting and scheduling took longer than we planned. We weren’t even sure we could do an in-person focus group, but we pulled it off during our field trip to the museum, and it ended up being one of the richest sessions we had.',
        },
        {
          type: 'p',
          text: 'What stood out to me most is that the same website has to serve a first-time visitor, a long-time volunteer and a researcher who only cares about the collections page, and each of them reads it in a completely different way. Running interpretation sessions right after every interview helped a lot, since we caught details while they were still fresh and could see patterns building across people.',
        },
        { type: 'figure', src: `${IMG}team-polar-bear.webp`, narrow: true, alt: 'Five of our team members smiling in front of a taxidermy polar bear in the museum’s collections room', caption: 'Some of the team with one of the museum’s biggest residents.' },
      ],
    },
  ],
}
