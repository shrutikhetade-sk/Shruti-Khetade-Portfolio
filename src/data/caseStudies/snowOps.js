// Case study: Snow Plow Operations communication tool for the City of Bowie.
// UMD AI Adoption Clinic (Values-Centered AI for Community Organizations), Fall 2026.
// Source: the final client report, handoff document and Figma prototype the team delivered.
// No real people are named; everyone is described by role.
const IMG = 'case-studies/snow-ops/'

export const snowOps = {
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      blocks: [
        { type: 'lead', text: 'Moving a city’s snow operations off the radio, the whiteboard and paper maps, without breaking a process that has worked for years.' },
        {
          type: 'p',
          text: 'In the City of Bowie, Maryland, snow operations are coordinated with a whiteboard, paper maps, radio and phone calls. During a storm that gets overwhelming for the truck drivers and the supervisor, and the supervisor has no single place to see the status of every road and where every driver is. Our three-person team designed a communication tool for the City: a phone app for drivers, contractors and inspectors, and a desktop dashboard for the supervisor.',
        },
        { type: 'figure', src: `${IMG}assignment-board.webp`, alt: 'Supervisor dashboard showing the assignment board, with columns for areas waiting by priority, available drivers, drivers working and areas awaiting inspection, and a panel to assign the next area to a contractor', caption: 'The supervisor’s assignment board, which moves the physical whiteboard onto a screen everyone can see.' },
        {
          type: 'stats',
          items: [
            { value: '4', label: 'user roles: supervisor, staff drivers, contractors and inspectors' },
            { value: '23', label: 'prototype screens across desktop and phone' },
            { value: '2', label: 'AI features, designed with human oversight' },
            { value: '1', label: 'final presentation and handoff to the City' },
          ],
        },
        { type: 'h3', text: 'My role' },
        {
          type: 'p',
          text: 'I was the design and prototype lead and the team’s responsible AI and ethics reviewer. I designed the annotated wireframes, the clickable Figma prototype for every role and the design system, ran the ethics review of the design, and presented the wireframes and prototype to the City. My teammates led research and documentation, built a working demo, and managed the project and client communication.',
        },
      ],
    },
    {
      id: 'problem',
      label: 'The problem',
      blocks: [
        { type: 'h3', text: 'How it works today' },
        {
          type: 'p',
          text: 'Before and during a storm, the supervisor lays out every road that needs plowing on a whiteboard, color-coded by status, and assigns routes one after another to whichever drivers and contractors are available. A driver only gets the next route after finishing the last one, and after every route they drive back to the office to pick up a paper map. Problems get reported by calling the supervisor or the main office, and an inspector checks each road before it counts as finished.',
        },
        {
          type: 'cards',
          items: [
            { title: 'Too much radio', text: 'Everything goes over the radio, which overwhelms both the drivers and the supervisor.' },
            { title: 'Trips back for maps', text: 'Drivers lose time driving back to the office for a paper map after every route.' },
            { title: 'No single view', text: 'The supervisor can’t see the status of all roads and where all drivers are in one place.' },
          ],
        },
        {
          type: 'p',
          text: 'In our interview with the City’s snow operations manager, communication and driver assignment came up as the two biggest problems, and what they asked for was a good communication system where the supervisor can see every road and every driver.',
        },
      ],
    },
    {
      id: 'research',
      label: 'Research & scope',
      blocks: [
        {
          type: 'steps',
          items: [
            { title: 'Understand', text: 'Interviewed the snow operations manager and worked with the City’s Smart City lead to map how routes are planned, assigned and reported back.' },
            { title: 'Define', text: 'Listed the problems in the current process and the data a full system would depend on: mapping software, fleet GPS tracking and the salt inventory log.' },
            { title: 'Narrow the scope', text: 'Worked with the client to focus on communication and coordination first, instead of digitizing the whole operation.' },
            { title: 'Design', text: 'Annotated wireframes, a clickable prototype for every role and a design system in Figma, plus an ethics review.' },
            { title: 'Validate and deliver', text: 'Changed the design based on client feedback, presented it to the City, and handed off a report and design rules for whoever builds it.' },
          ],
        },
        { type: 'h3', text: 'Why we narrowed the scope' },
        {
          type: 'p',
          text: 'Our first idea was to digitize everything, from route planning to salt tracking and emergency response. But the City’s process has worked for years, and a storm is the worst time for a new tool to fail, so we focused on the problem the client felt most. Route assignments, status updates, messaging and escalation are in scope. Centralized route management, inventory tracking, system integrations and AI route planning, which needs data from many storms, are left for later.',
        },
        {
          type: 'p',
          text: 'Client feedback shaped the design along the way. It narrowed the focus to how drivers and contractors talk to the supervisor, added message channels that work like Slack, and added a notification with the next route so drivers no longer go back to the office.',
        },
      ],
    },
    {
      id: 'design',
      label: 'The design',
      blocks: [
        {
          type: 'p',
          text: 'Both parts share one live view of the storm: the areas, who is assigned where, the status of each road and the messages between everyone. Each feature replaces something that is done by radio, phone or paper today.',
        },
        { type: 'h3', text: 'Supervisor dashboard' },
        {
          type: 'p',
          text: 'The supervisor sets up the storm and invites that storm’s contractors, assigns every area on the board before the storm starts, then follows the storm on a live map. Help requests and inspection results arrive in one place, an area that’s sent back can be reassigned in a few clicks, and closing the storm removes contractor access and drafts a post-storm summary.',
        },
        { type: 'figure', src: `${IMG}live-map.webp`, alt: 'Supervisor dashboard live map with road segments colored by status, truck markers, summary counts for verified areas, areas awaiting inspection, open driver requests and drivers available, and a live activity feed', caption: 'The live map gives the supervisor the one view missing today: every area’s status and where drivers are during their shift.' },
        { type: 'h3', text: 'Phone app for the field' },
        {
          type: 'p',
          text: 'Drivers see their current assignment and its area on a map, so contractors don’t need a paper map. One tap marks an area plowed, and after confirming they’re ready, the next route arrives on the phone. Messages use quick replies and hold-to-talk instead of typing. A Need help button covers salt, truck problems and unsafe roads, and goes to the supervisor first and then the main office, just like today. Inspectors verify an area or send it back with a note from their own queue.',
        },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}phone-next-route.webp`, alt: 'Phone screen showing a section marked plowed and awaiting inspection, with a new route assignment card, a small map and Accept or Can’t take it buttons', caption: 'Mark an area plowed and get the next route without going back to the office.' },
            { src: `${IMG}phone-messages.webp`, alt: 'Phone messages screen with an AI summary of missed messages, the source message for one line highlighted, quick reply chips and a hold to talk button', caption: 'Messages replace most radio traffic, and the AI summary links each line to its source.' },
            { src: `${IMG}phone-inspector.webp`, alt: 'Inspector phone screen with a queue of plowed sections awaiting inspection, each with Verify and Send back buttons', caption: 'Inspectors verify or send back, so an area only counts as finished after inspection.' },
            { src: `${IMG}phone-contractor-invite.webp`, alt: 'Contractor phone screen showing an invitation to help with a storm, with forecast, report time, region, assigned area and truck, and a note that location is shared only on shift', caption: 'Contractors join each storm through a text-message invite, with no permanent accounts.' },
          ],
        },
        { type: 'h3', text: 'Design decisions' },
        {
          type: 'cards',
          items: [
            { title: 'One tap or a short hold', text: 'Drivers operate a plow in bad weather, so every action needs very little reading or typing, and the app isn’t meant to be used while plowing.' },
            { title: 'Plowed isn’t verified', text: 'A driver marks an area plowed (orange), and only an inspector can mark it verified (green). This keeps the City’s inspection step and stops roads from looking done when they aren’t.' },
            { title: 'Ready before the next route', text: 'Drivers confirm they’re ready before a new route opens, so an assignment never appears while they’re still finishing.' },
            { title: 'Never block work', text: 'When signal drops, the app says so, saves updates to send later and points drivers to the radio, which stays as the backup.' },
            { title: 'Keep what already works', text: 'The same roles, escalation path and road statuses as the whiteboard, which keeps the learning curve small.' },
          ],
        },
        { type: 'h3', text: 'Design system' },
        {
          type: 'p',
          text: 'I built a design system in Figma so the screens stay consistent and are easier to build: reusable components like buttons, status pills, chips, message bubbles, map markers, toasts and inspection cards, along with 14 text styles, 14 icons and color variables with a basic night mode.',
        },
      ],
    },
    {
      id: 'ethics',
      label: 'Responsible AI',
      blocks: [
        {
          type: 'p',
          text: 'The designs include two AI features: a “catch me up” summary of the messages a driver missed while plowing, and a draft post-storm report for the supervisor. As the ethics reviewer, I made sure the AI only summarizes and people make every decision.',
        },
        {
          type: 'cards',
          items: [
            { title: 'Human oversight', text: 'The AI never assigns, verifies or escalates anything. The post-storm report is a draft the supervisor edits, with changes tracked, before it’s exported.' },
            { title: 'Transparency', text: 'Every line of the missed-message summary links back to the original message, so a driver can check it.' },
            { title: 'Worker privacy', text: 'Driver location comes from the phone’s GPS and is shared only during a shift. Outside a shift, nobody can see where a driver is.' },
            { title: 'Contractor access', text: 'Contractors get access one storm at a time, and closing the storm removes all of them after the supervisor confirms.' },
          ],
        },
        {
          type: 'p',
          text: 'We kept AI to these two features on purpose, since the client wanted to fix communication first, and AI for planning routes would need data from many storms that the City doesn’t collect yet.',
        },
      ],
    },
    {
      id: 'outcome',
      label: 'Outcome & reflection',
      blocks: [
        {
          type: 'p',
          text: 'We presented the problem, the wireframes, the clickable prototype and a working demo to the City’s Smart City lead in December 2026. We then handed off a client report, the Figma file and a set of design rules for whoever builds the tool, along with the decisions the City still needs to make, like who owns the tool and who can see location data.',
        },
        { type: 'h3', text: 'Recommended next steps' },
        {
          type: 'list',
          items: [
            'Test the prototype with staff drivers, contractors, inspectors and the supervisor before building anything',
            'Build a real-time version from the designs, the design system and the demo',
            'Try it for one storm with the radio still running',
            'Measure radio and phone calls, the time to give a driver the next route, and the time from plowed to verified',
          ],
        },
        { type: 'h3', text: 'Limitations' },
        {
          type: 'p',
          text: 'The project ended at the research and design stage, so nothing was tested with real drivers, and our understanding of the workflow comes from one interview with the snow operations manager and our conversations with the Smart City lead. The AI features exist only as designs, so how accurate the summaries are with real messages still has to be tested.',
        },
        { type: 'h3', text: 'What I took away' },
        {
          type: 'p',
          text: 'The hardest part wasn’t designing screens, it was deciding what to leave out, since a whole digital operations system sounded exciting but the City really needed communication to work first. Being the ethics reviewer also changed how I designed, because every time I added a feature I had to ask whether it could distract a driver, track someone when it shouldn’t, or let the AI make a call that a person should make.',
        },
      ],
    },
  ],
}
