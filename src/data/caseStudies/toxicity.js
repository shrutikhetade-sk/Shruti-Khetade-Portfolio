// Case study: Toxicity in Multiplayer Video Games (INST710, Fall 2025).
// Source: Team Yellow's final presentation deck. Figures live in /public/case-studies/toxicity/.
const IMG = 'case-studies/toxicity/'

export const toxicity = {
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      blocks: [
        { type: 'lead', text: 'The player experience is broken. We explored how to fix it.' },
        {
          type: 'p',
          text: 'Toxicity in online gaming damages player experiences and the growth of game communities. Our team ran exploratory research with active multiplayer gamers to understand the forms of toxic behavior they run into, how those moments affect them, and what they think would make gaming spaces healthier and more inclusive.',
        },
        {
          type: 'stats',
          items: [
            { value: '26', label: 'survey responses from multiplayer gamers' },
            { value: '6', label: 'contextual interviews, ~30 minutes each' },
            { value: '3', label: 'personas from the synthesis' },
            { value: '3', label: 'design visions' },
          ],
        },
        {
          type: 'p',
          text: 'This was a six-person team project for INST710 User Experience Research Methods at the University of Maryland. Each team member conducted one of the six contextual interviews.',
        },
      ],
    },
    {
      id: 'problem',
      label: 'The problem',
      blocks: [
        {
          type: 'p',
          text: 'We wanted to identify not just the most common or harmful types of toxic behavior, but also how players cope with it and what changes they would like to see. Understanding players’ ideal experiences could point to ways of making games more positive and inclusive, and show how toxic interactions affect enjoyment and emotional well-being.',
        },
        {
          type: 'questions',
          title: 'Research questions',
          items: [
            'What do players think of toxicity in multiplayer video games?',
            'How can toxic behaviors in these games be reduced to create more positive player experiences?',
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
            { title: 'Research planning', text: 'Defined the purpose of the study, target audience and research questions, and planned data collection.' },
            { title: 'Surveys', text: 'Collected 26 surveys from multiplayer gamers for quantitative data across a wide range of players.' },
            { title: 'Contextual interviews', text: 'Interviewed 6 online multiplayer gamers over one month.' },
            { title: 'Analysis', text: 'Turned the data into an affinity diagram, personas and a relationship model.' },
            { title: 'Conceptual design', text: 'Ideated design visions to reduce toxicity and make gaming more positive.' },
          ],
        },
        { type: 'h3', text: 'Preparing the study' },
        {
          type: 'p',
          text: 'We iterated on the interview guide so every question mapped to our research goals, then ran a pilot interview to test the flow, timing, recording setup and consent language. We drafted the survey in Google Forms (easy to manage, anonymous, simple to collect) and piloted it ourselves for clarity, question order and ease of completion.',
        },
        {
          type: 'p',
          text: 'The survey went out through the UMCP Discord gaming channel and to friends and acquaintances who play multiplayer games. It ended by asking whether people would volunteer for a follow-up interview, which became our recruitment pool for the next stage.',
        },
        { type: 'h3', text: 'Interviews' },
        {
          type: 'p',
          text: 'Semi-structured virtual sessions of about 30 minutes, recorded with consent, with detailed notes and artifacts such as screenshots and chat logs. Five participants identified as male and one as non-binary. We asked about:',
        },
        {
          type: 'list',
          items: [
            'Background and habits: how often they play, with friends or alone, text or voice chat',
            'Experiences with toxicity: a recent game where it happened and how it affected their enjoyment',
            'Responses and coping: what they do, whether they report it, and what happened when they did',
            'Expectations and solutions: what would make the environment more positive, and whether current strategies work',
          ],
        },
      ],
    },
    {
      id: 'analysis',
      label: 'Analysis',
      blocks: [
        {
          type: 'p',
          text: 'After interpretation sessions for each interview, we wrote affinity notes and built an affinity diagram bottom-up: yellow notes for individual observations, blue notes naming each cluster in the participants’ voice, then pink and green notes for higher-level themes. Notes that fit nowhere went to an “affinity graveyard.”',
        },
        { type: 'figure', src: `${IMG}affinity-diagram.webp`, alt: 'Affinity diagram with clusters of yellow notes under blue, pink and green theme notes', caption: 'Affinity diagram. Top-level themes: what shapes toxicity in online gaming, the need for innovative solutions, and how context and tolerance affect perception of toxicity.' },
        { type: 'h3', text: 'What the survey showed' },
        {
          type: 'stats',
          items: [
            { value: '19.2%', label: 'encounter toxic behavior very often' },
            { value: '15.4%', label: 'encounter it often' },
            { value: '50%', label: 'encounter it sometimes' },
          ],
        },
        {
          type: 'p',
          text: 'The most common forms were verbal abuse or insults in text and voice chat, spamming or trolling, and unsportsmanlike conduct such as rage quitting and taunting. Many respondents said toxicity makes the game less enjoyable, leaves them annoyed or angry, makes them less likely to talk to teammates, and makes them want to stop playing.',
        },
        { type: 'h3', text: 'Personas' },
        {
          type: 'cards',
          items: [
            { title: 'The Affected Player', text: 'Experiences toxicity directly; it and low self-esteem weigh heavily on his gaming experience.' },
            { title: 'The Advocate', text: 'Sees toxicity happen without usually being the target, and wants it reduced.' },
            { title: 'The Normalizer', text: 'Sees toxicity as part of gaming and sometimes takes part in it.' },
          ],
        },
        { type: 'figure', src: `${IMG}persona-affected-player.webp`, alt: 'Persona card for Leon Alfonso, the Affected Player', caption: 'Persona 1, the Affected Player: “I was constantly having to make the choice: do I keep playing this game because I love it or do I quit because these players are toxic?”' },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}persona-advocate.webp`, alt: 'Persona card for the Advocate', caption: 'Persona 2, the Advocate' },
            { src: `${IMG}persona-normalizer.webp`, alt: 'Persona card for the Normalizer', caption: 'Persona 3, the Normalizer' },
          ],
        },
        { type: 'h3', text: 'Relationship model' },
        {
          type: 'p',
          text: 'We mapped the relationships that shape a player’s experience, from friends and teammates in their inner circle, to random players, to game support and developers they reach only through one-sided report systems. It showed where relationships reinforce toxicity and where they reduce it.',
        },
        { type: 'figure', src: `${IMG}relationship-model.webp`, alt: 'Relationship model: concentric circles of player relationships from inner comfort zone to game support', caption: 'Relationships in multiplayer video games, from more frequent to less frequent contact.' },
      ],
    },
    {
      id: 'findings',
      label: 'Key findings',
      blocks: [
        {
          type: 'cards',
          items: [
            { title: 'Playing with friends is a shield', text: 'Some players intentionally play only with friends to avoid toxicity. They can trust friends to listen to their suggestions.' },
            { title: 'Toxicity follows identity', text: 'Players who don’t fit the majority identity (white, straight, male) face toxicity more often. Even playing certain characters or using icons like LGBTQ flags can trigger it.' },
            { title: 'Toxicity follows skill level', text: 'New or struggling players are frequent targets. Teaching new players helps, but they shouldn’t carry the responsibility for reducing the toxicity they face.' },
          ],
        },
        {
          type: 'p',
          text: 'Toxicity clustered in competitive games such as League of Legends, Valorant, Counter-Strike and Overwatch, especially when a player performed badly. Most players disliked it, but a few said it motivates them or is “part of the game,” and some admitted answering toxicity with toxicity. Opinions on report systems were split: some found them effective, others not at all.',
        },
      ],
    },
    {
      id: 'design',
      label: 'Design directions',
      blocks: [
        {
          type: 'p',
          text: 'We recreated our affinity diagram on the wall for an in-class wall walk and walked classmates and the teaching team through our process and findings. Their questions and suggestions validated our analysis and fed a structured visioning session, where we sketched and built on each other’s ideas.',
        },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}wall-walk-1.webp`, alt: 'Classmates gathered around laptops at tables, reviewing our work during the wall walk', caption: 'Wall walk: classmates and the teaching team reviewing our work' },
            { src: `${IMG}wall-walk-2.webp`, alt: 'Collage of our affinity notes on the wall and a whiteboard with our relationship model and personas', caption: 'Our affinity notes, models and personas on the wall' },
          ],
        },
        {
          type: 'cards',
          items: [
            { title: 'Vision 1: AI-moderated chat', text: 'Filter or modify toxic text chat in real time to cut exposure to harmful language and lift the burden of muting from players. Open questions: voice chat and player consent.' },
            { title: 'Vision 2: Culture through influencers', text: 'Use trusted streamers and in-game tips to shift community norms. Risk: content fatigue for experienced players.' },
            { title: 'Vision 3: Behavior-based matchmaking', text: 'Let players rate teammates’ conduct and match people with similar ratings. Risks: rating misuse and longer queues.' },
          ],
        },
        { type: 'figure', src: `${IMG}vision-sketch.webp`, alt: 'Team sketching on a whiteboard, and the whiteboard covered in vision ideas and sticky notes', caption: 'Our visioning session, building on each other’s ideas at the whiteboard.' },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}concept-tutorial.webp`, alt: 'Chalkboard sketch of a game lobby with a tutorial button, character tips and an AI-moderated chat box', caption: 'Concept: a tutorial screen with character tips and AI-moderated chat.' },
            { src: `${IMG}concept-rating.webp`, alt: 'Chalkboard sketch of a post-match screen where players rate four teammates out of five stars', caption: 'Concept: rating teammates’ behavior after a match, used for matchmaking.' },
          ],
        },
      ],
    },
    {
      id: 'reflection',
      label: 'Outcome & reflection',
      blocks: [
        {
          type: 'p',
          text: 'Toxicity isn’t just individual bad behavior. It’s shaped by competitive pressure, anonymity and inconsistent moderation. Players protect themselves by muting chat, avoiding ranked modes or playing only with friends. Responsibility has to shift from players to design: clearer behavioral expectations, transparent moderation, and tools that reward positive interaction instead of only punishing bad behavior.',
        },
        { type: 'h3', text: 'Limitations' },
        {
          type: 'list',
          items: [
            'Self-reported survey data, open to personal bias and different ideas of what counts as toxic',
            'A small, mostly male participant pool that underrepresents women and gender-diverse players',
            'Future work: a larger, more diverse sample and longitudinal studies of repeated exposure',
          ],
        },
        { type: 'h3', text: 'What I took away' },
        {
          type: 'p',
          text: 'The biggest insight for me was how much emotional effort players spend just to keep playing: adapting how they talk, limiting social interaction or sticking to trusted friends. That points to a systemic problem, not individual weakness, and reinforced how important it is to design multiplayer systems for psychological safety.',
        },
      ],
    },
  ],
}
