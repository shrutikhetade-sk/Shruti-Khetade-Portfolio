// Case study: Industrial IoT sensor-data dashboard at Capgemini (project Jun – Oct 2022). Under NDA.
// Sources: Shruti's old Wix case study and her answers. No client is named, and no numbers
// are shared. Only screenshots she has already published may be shown.
const IMG = 'case-studies/capgemini/'

export const capgemini = {
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      blocks: [
        { type: 'lead', text: 'Turning floods of sensor data from factories in several locations into a dashboard people on the plant floor can actually use.' },
        {
          type: 'p',
          text: 'At Capgemini I worked as a Sr. Analyst / Software Engineer on Industrial IoT platforms for manufacturing clients. From June to October 2022 I led a four-person development team building a dashboard for monitoring sensor data from manufacturing plants in several locations.',
        },
        {
          type: 'stats',
          items: [
            { value: '4', label: 'person development team that I led' },
            { value: '2', label: 'views of the same data: table and graph' },
            { value: '1', label: 'Received Rising Star award for the project' },
          ],
        },
      ],
    },
    {
      id: 'problem',
      label: 'The problem',
      blocks: [
        {
          type: 'cards',
          items: [
            { title: 'Too much to interpret', text: 'Plants produced huge volumes of sensor data, and monitoring it needed a lot of manual interpretation.' },
            { title: 'Slow comparisons', text: 'Comparing machines and plants across locations took a long time.' },
            { title: 'Heavy pages', text: 'Large datasets loaded slowly, which made the dashboard frustrating to use.' },
            { title: 'Hidden patterns', text: 'Critical patterns and anomalies were hard to spot quickly.' },
          ],
        },
      ],
    },
    {
      id: 'users',
      label: 'Designing for the plant floor',
      blocks: [
        {
          type: 'p',
          text: 'Through usability walkthroughs, client demos and feedback sessions, we learned how people at the plants actually worked, and two findings changed the design.',
        },
        {
          type: 'cards',
          items: [
            { title: 'Main actions on the left', text: 'At first all the action buttons were on the right. People on the plant floor told us they mostly used their left hand, so we moved the major tasks to the left side.' },
            { title: 'Buttons, not touch', text: 'The machines in the factory had physical buttons, not touchscreens, so we updated the interface to work with button controls instead of assuming touch.' },
          ],
        },
        {
          type: 'p',
          text: 'Both changes came from watching and listening to users, not from the requirements we started with, which is why I still bring them up when I talk about this project.',
        },
      ],
    },
    {
      id: 'design',
      label: 'The design',
      blocks: [
        {
          type: 'cards',
          items: [
            { title: 'Two views, one toggle', text: 'Switch between a table for exact values and graphs for comparing machines across plants or within one site.' },
            { title: 'Layered filters', text: 'Narrow the data by location, plant unit, sensor type and time period.' },
            { title: 'Faster to use', text: 'Real-time updates, customizable charts, quick filter and search, and export for further analysis.' },
            { title: 'Old view still available', text: 'The redesigned interface is cleaner, but users can switch back to the old version, since some people were used to it and some information was easier for them to process the old way.' },
          ],
        },
        { type: 'figure', src: `${IMG}location-filter.webp`, narrow: true, alt: 'Dialog titled Select a Context From Hierarchy listing plant locations under a country, with Close and Save buttons', caption: 'Filters to choose the location of the manufacturing plant.' },
        { type: 'figure', src: `${IMG}worker-efficiency.webp`, alt: 'Table of worker efficiency with date range, filters for year, week, day, date, team, machine and shift, and an Export to Excel button', caption: 'The page for viewing worker efficiency on each machine, with filters and export.' },
        { type: 'h3', text: 'Before and after' },
        {
          type: 'p',
          text: 'We redesigned the charts to be cleaner and easier to read, for example turning dense stacked bars of machine status into line charts and replacing small rings with clearer gauges.',
        },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}old-status-bars.webp`, alt: 'Old version: dense stacked bar chart of machine on and failure status over several months', caption: 'Before: machine status as dense stacked bars.' },
            { src: `${IMG}new-status-lines.webp`, alt: 'New version: line chart of machine on and failure status over the same months', caption: 'After: the same status as a line chart.' },
          ],
        },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}old-oee.webp`, alt: 'Old version: four small rings for OEE, availability, performance and quality', caption: 'Before: OEE factors as small rings.' },
            { src: `${IMG}new-oee.webp`, alt: 'New version: four gauges for the OEE factors', caption: 'After: OEE factors as gauges.' },
          ],
        },
        { type: 'figure', src: `${IMG}old-vs-new.webp`, narrow: true, alt: 'Side-by-side overview of the older version and new version of the dashboard charts', caption: 'The old UI next to the revamped, cleaner UI. Users can switch back to the old version.' },
        { type: 'h3', text: 'Making it fast' },
        {
          type: 'p',
          text: 'We built it with an Angular frontend, a .NET Core backend and Azure services including Cosmos DB and Azure DevOps, using modular components and optimized APIs. To handle the data volume, we added pagination, lighter filters to cut UI load time, caching, and fewer API calls to reduce server load.',
        },
      ],
    },
    {
      id: 'reflection',
      label: 'Outcome & reflection',
      blocks: [
        {
          type: 'list',
          items: [
            'Faster analysis, since people could flip between table and graph views instead of digging through raw data',
            'Better load performance on large datasets',
            'Clearer data to support decisions, and better stakeholder satisfaction',
            'I received a Rising Star award for the project',
          ],
        },
        {
          type: 'p',
          text: 'Leading the team was new for me, and I learned that my job wasn’t only writing good code but making sure we were building the right thing. The left-hand finding is the one I remember most, since it was such a small detail and we never would have guessed it from the requirements, but it made a real difference for the people using the dashboard every day.',
        },
      ],
    },
  ],
}
