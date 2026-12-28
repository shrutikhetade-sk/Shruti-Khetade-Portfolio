// Case study: Frontend Developer Intern at ACS Publications (Summer 2026).
// Sources: Shruti's internship poster, her copyediting tools research doc, and her answers.
// No people are named.
const IMG = 'case-studies/acs/'

export const acs = {
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      blocks: [
        { type: 'lead', text: 'Helping a major scientific publisher move its journals to a new platform, one page, one journal and one bug at a time.' },
        {
          type: 'p',
          text: 'ACS Publications, the publishing arm of the American Chemical Society, is migrating its journals to Silverchair, a new content management and delivery platform. That means building new pages, checking that every journal, volume and issue moved over correctly, and fixing what didn’t, so editors and readers get a smooth, reliable experience. I spent the summer as a Frontend Developer Intern on the GTS CE team in the Publications Division, working across all of these.',
        },
        {
          type: 'stats',
          items: [
            { value: '3', label: 'custom pages designed and developed' },
            { value: '90+', label: 'migrated journals validated' },
            { value: '39', label: 'migration issues found and reported' },
            { value: '15+', label: 'pull requests reviewed' },
            { value: '5', label: 'QA issues resolved' },
            { value: '9', label: 'copyediting tools evaluated' },
          ],
        },
        {
          type: 'p',
          text: 'I worked in Figma, VS Code, Jira, GitHub and Silverchair, building with HTML, CSS and JavaScript.',
        },
      ],
    },
    {
      id: 'pages',
      label: 'Frontend development',
      blocks: [
        {
          type: 'p',
          text: 'I designed and built three custom pages on Silverchair: the End User License Agreement page, a Reagent Chemicals page, and the author guidelines page on how to submit a manuscript. These are content-heavy pages people read carefully, like legal terms and submission rules, so the layout had to stay clear and easy to scan on every screen size.',
        },
        {
          type: 'steps',
          items: [
            { title: 'Wireframe in Figma', text: 'Laid out each page for desktop, tablet and mobile before writing any code.' },
            { title: 'Build with the design system', text: 'Developed the pages using ACS’s existing design system, so they match the rest of the platform.' },
            { title: 'Test responsive and accessible', text: 'Checked the layouts on every breakpoint and tested the pages I built with the Windows screen reader.' },
            { title: 'Ship to production', text: 'My first page went to production in my third week.' },
          ],
        },
        { type: 'figure', src: `${IMG}eula-wireframe.webp`, alt: 'Figma wireframes of the End User License Agreement page at desktop, tablet and mobile sizes', caption: 'My Figma wireframe of the End User License Agreement page at desktop, tablet and mobile sizes.' },
        { type: 'figure', src: `${IMG}eula-live.webp`, alt: 'The live End User License Agreement page on the ACS Publications site, with a banner of journal covers above the page title and license terms', caption: 'The same page live on Silverchair.' },
      ],
    },
    {
      id: 'migration',
      label: 'Migration validation',
      blocks: [
        {
          type: 'p',
          text: 'A migration is only as good as what actually arrives on the other side. I compared the legacy ACS Publications site with the new Silverchair site for more than 90 journals, checking that every journal, volume and issue had been carried over correctly.',
        },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}journal-legacy.webp`, alt: 'Legacy ACS Publications site showing the list of issues for the Journal of the American Chemical Society, with decade and year tabs and issue covers', caption: 'A journal’s list of issues on the legacy site.' },
            { src: `${IMG}journal-silverchair.webp`, alt: 'New Silverchair site showing the list of issues for the Journal of the American Chemical Society as a grid of issue covers with volume, issue, date and page ranges', caption: 'The same journal on the new Silverchair site.' },
          ],
        },
        {
          type: 'p',
          text: 'I found 39 issues where journals, volumes or issues were missing from the new site because they hadn’t been migrated. I reported each one, and they were all fixed.',
        },
      ],
    },
    {
      id: 'reviews',
      label: 'Code review & QA',
      blocks: [
        {
          type: 'p',
          text: 'I reviewed more than 15 pull requests on GitHub for code quality, functionality and consistency, tested pages and fixed QA issues. Every change went through the same release flow: development, deploy to stage and open a pull request, PR approval, QA testing, user acceptance testing, final PR approval, then merge to main. Anything that failed QA or UAT went back to be fixed and retested.',
        },
        { type: 'figure', src: `${IMG}release-workflow.webp`, alt: 'Release workflow diagram: development, deploy to stage and create PR, PR approval, QA testing, UAT testing, final PR approval and merge to main, with fix and retest loops after QA and UAT failures', caption: 'The release workflow every change went through, with fix-and-retest loops after QA and UAT.' },
      ],
    },
    {
      id: 'copyediting',
      label: 'Copyediting tools research',
      blocks: [
        {
          type: 'p',
          text: 'Alongside development, I supported the editorial team at C&EN (Chemical & Engineering News) by researching copyediting tools for scientific and academic writing. They needed something that works inside Microsoft Word, handles technical writing well, and keeps confidential or embargoed copy safe.',
        },
        {
          type: 'p',
          text: 'I compared nine tools: AP StyleGuard Pro, Tansa, LanguageTool, Antidote, WordRake, Acrolinx, Sapling, Outwrite and Ginger.',
        },
        {
          type: 'cards',
          items: [
            { title: 'Features and integration', text: 'What each tool corrects (spelling, grammar, style, paraphrasing), whether it works with Word, and whether custom style rules can be shared across a team.' },
            { title: 'Trial and access', text: 'Which tools offer a free version or trial, and which only sell through demos or enterprise sales.' },
            { title: 'Editing accuracy', text: 'I wrote a sample chemistry paragraph with planted spelling, grammar and style errors and ran it through the free tools to see what each one caught.' },
            { title: 'Security', text: 'Where the text goes: whether it stays on the user’s machine or is sent to the cloud, and what’s known about storage, retention and AI training.' },
          ],
        },
        { type: 'h3', text: 'What I found' },
        {
          type: 'list',
          items: [
            'All the free tools I tested handled spelling and grammar well. The differences were in paraphrasing, which often needed a paid plan, and in how well they suited technical, academic writing.',
            'Security was the biggest differentiator. WordRake ranked highest since it runs entirely on the local machine and never sends text to the cloud, which makes it a good fit for confidential or embargoed copy.',
            'For enterprise tools like Tansa, Antidote and Acrolinx, security depends on how they’re deployed, so I listed what the team would need to confirm with each vendor.',
            'I also suggested three privacy-friendly alternatives: an offline grammar checker, Microsoft Editor with connected experiences turned off, and a cloud tool that deletes documents shortly after processing.',
          ],
        },
      ],
    },
    {
      id: 'reflection',
      label: 'Reflection',
      blocks: [
        { type: 'figure', src: `${IMG}me-with-poster.webp`, narrow: true, alt: 'Shruti standing next to her internship poster, titled My Journey as a Frontend Developer Intern, at the end-of-summer poster session', caption: 'Presenting my internship poster at the end of the summer.' },
        {
          type: 'cards',
          items: [
            { title: 'Design, development and accessibility go together', text: 'A strong user experience comes from thinking about design, technical implementation and accessibility from the very beginning, not one after another.' },
            { title: 'Small details have a big impact', text: 'QA testing and content validation showed me how much attention to detail shapes the quality of a digital product.' },
            { title: 'Growth happens through collaboration', text: 'Working with developers, QA engineers and editorial teams helped me communicate better and contribute more.' },
          ],
        },
        {
          type: 'p',
          text: 'Coming from four years of building dashboards, I thought I knew frontend work, but this internship showed me a different side of it, since so much of a migration is checking that nothing got lost along the way and that a page still works for someone using a screen reader. I also learned a lot outside my daily work, from networking events and learning sessions to intern activities, and I got to present everything I did on a poster at the end of the summer.',
        },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}team-lunch.webp`, alt: 'The GTS CE team gathered together at a team lunch', caption: 'Team lunch with the GTS CE team.' },
            { src: `${IMG}intern-escape-room.webp`, alt: 'The Summer 2026 intern class together after an escape room outing', caption: 'The Summer 2026 interns at an escape room.' },
          ],
        },
      ],
    },
  ],
}
