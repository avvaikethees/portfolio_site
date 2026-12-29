export const metadata = {
  title: 'CV — Avvai Ketheeswaran',
  robots: { index: false, follow: false },
};

// Edit the entries below to update the CV.
const summary =
  "I'm a multidisciplinary people-person with experience in publishing, tech, and the climate sciences. I love communicating complex ideas clearly, building systems that keep projects moving, and creating spaces where communities can learn and make things together.";

const experience = [
  {
    title: 'Publisher Success & Enablement Lead (Account Manager)',
    org: 'Indiegraf Media',
    dates: 'May 2026 – Jan 2027',
    meta: 'Platform supporting independent news publishers',
    details: [],
  },
  {
    title: 'Production Coordinator',
    org: 'Playwrights Canada Press',
    dates: 'Aug 2021 – present',
    meta: 'Independent publishing press. Part-time, remote',
    details: [
      'Coordinated the production of 20–25 books a year (plays, academic books, and essay anthologies), working with authors, editors, designers, and other stakeholders to keep projects on schedule and within budget.',
      'Formatted, copy-edited, fact-checked, and proofread manuscripts.',
      'Typeset interiors and designed book covers.',
      'Converted print files to accessible EPUBs and PDFs, validated with ACE by DAISY and EPUBCheck. Built an AI-assisted workflow that cut conversion time from 4–6 hours per book to about an hour.',
      'Developed and refined the author onboarding guide, and supported authors through the publishing process from submission to publication.',
      'Screened manuscripts against the press’s mission and submission standards, and maintained book records and metadata.',
    ],
  },
  {
    title: 'Full-Stack Product Developer',
    org: 'Two Story Robot',
    dates: 'Jan 2021 – Feb 2026',
    meta: 'Software agency · Full-time, remote',
    details: [
      'Delivered 8 web and mobile applications end to end on a small agile team, for clients in the climate, insurance, healthcare, and education sectors.',
      'Took on project management: discovery calls, proposals and grants, roadmaps, meeting agendas, invoicing, documentation, and the customer support inbox for three products.',
      'Built community around climate and tech: weekly coffee chats, office hours, in-person meetups, an academic paper reading group, and Hack Heroes, a mentorship program for emerging agriculture and tech innovators.',
    ],
    // Shown as collapsible sections under the bullets.
    projects: [
      {
        name: 'LensVX',
        body: 'Helped modernize legacy wildfire-modelling software into a cloud-based platform with complex geospatial UI (Mapbox, DeckGL, D3, TypeScript, GraphQL), reducing simulation time by 91%. Built an interactive weather-scenario simulator for the landing page that improved demos and client conversations.',
      },
      {
        name: 'TechScaler',
        body: 'Led the development of an AI agent inside a React decision-making tool for scaling climate businesses, reducing user-research workflows from several hours to under one.',
      },
      {
        name: 'Wildfire tools',
        body: 'Built wildfire tools that turn complex environmental data into actionable insights, including a risk tool for crews working with heavy machinery in remote forests and an animal evacuation tool for small-scale farmers during floods and fires.',
      },
    ],
  },
    {
    title: 'Social Media & Project Coordinator',
    org: 'OwlCrate Jr',
    dates: 'May 2019 – Sept 2020',
    meta: 'Subscription book box for kids · Full-time, Vancouver',
    details: [
      'Managed social media and led community-building projects such as live author interviews, YouTube book reviews, and a book club.',
      'Wrote newsletters, blogs, and lesson plans for teachers and parents to accompany each monthly theme for 5,000+ subscribers.',
      'Built partnerships with artists and book-related businesses, represented the brand at trade shows, and supported customer service in Zendesk.',
    ],
  },
  {
    title: 'Designer & Marketing Associate',
    org: 'Asparagus Magazine',
    dates: 'Oct 2019 – ongoing contract',
    meta: 'Non-profit environmental magazine · Biannual contract',
    details: [
      'Design and lay out a biannual intersectional environmental print magazine, including infographics that communicate complex scientific topics.',
      'Copy-edit and fact-check 15–20 articles per issue (CMOS) and developed the house style guide.',
      'Support fundraising, donor outreach, local business partnerships, and the merch shop.',
      'Represent the magazine at farmers’ markets and neighbourhood events.',
    ],
  },
  {
    title: 'Managing Editor (Volunteer)',
    org: 'Starfish Canada',
    dates: 'Jan 2019 – Sept 2020',
    meta: 'Online youth environmental advocacy journal',
    details: [
      'Recruited, onboarded, and mentored 50+ volunteer youth writers and editors, and ran workshops on editing, research habits, and pitching.',
      'Kept published work in line with the journal’s mission, and developed partnerships with established environmental organizations across Canada.',
    ],
  },
  {
    title: 'Research Assistant',
    org: 'Simon Fraser University & Queen’s University',
    meta: '',
    details: [
      'SFU School of Communication (2019–2021): researched the impact of analog crafting activities on classroom community and students’ design practice; designed surveys, conducted interviews, and synthesized results.',
      'Queen’s University (2014–2016): assisted with field research in the Freshwater Fisheries Conservation Lab and Dr. Lonnie Aarssen’s Plant Ecology and Evolution lab.',
    ],
  },
  {
    title: 'Visitor & Engagement Coordinator',
    org: 'Shaw Centre for the Salish Sea',
    dates: 'May 2016 – Mar 2017',
    meta: 'Non-profit aquarium · Sidney, BC',
    details: [
      'Shared knowledge about the aquarium’s animals, habitats, and conservation work.',
      'Helped run summer camps and evening lectures.',
    ],
  },
];

const community = [
  {
    title: 'Book Bike & Zine Workshops',
    dates: '2025 – Present',
    details:
      'Built a mobile zine library on a bike; lead free community workshops on making zines at markets, city events, classrooms, and libraries.',
  },
  {
    title: 'Raingarden Volunteer',
    dates: '2025 – Present',
    details: 'Help build and maintain two raingardens in the city by understanding the ecosystem and doing basic gardening work. Build community and share knowledge on green infrastructure.',
  },
  {
    title: 'Municipal campaign volunteer',
    dates: '2025 – 2026',
    details: 'Canvassing and tabling for progressive, climate-focused municipal parties in Vancouver.',
  },
  {
    title: 'Hospitality',
    dates: '2010 – 2020',
    details: 'Ten years as a server and shift leader in restaurants and cafes in Ontario, Alberta, and BC.',
  },
];

const education = [
  { title: 'Master of Publishing', org: 'Simon Fraser University', dates: '2019' },
  { title: 'Full-Stack Web Development', org: 'Lighthouse Labs', dates: '2020' },
  { title: 'Bachelor of Science (Honours), Biology', org: 'Queen’s University', dates: '2015' },
];

const skills = [
  {
    label: 'Publishing & design',
    value:
      'InDesign, Illustrator, Photoshop, typesetting, cover design, structural editing, copy-editing, proofreading, accessible EPUBs, CMOS / APA / MLA',
  },
  {
    label: 'Writing',
    value: 'Copywriting, technical writing, documentation, grant and report writing',
  },
  {
    label: 'Technical',
    value: 'JavaScript / TypeScript, React, Next.js, Node.js, GraphQL, Python, AWS, SQL & NoSQL, Mapbox, DeckGL, D3',
  },
  {
    label: 'Project management',
    value: 'Notion, Asana, Trello, Jira, Shortcut, Figma, Google Workspace, Microsoft Office, Zendesk',
  },
];

function SectionHeading({ children }) {
  return (
    <h2 className="text-xl font-semibold text-zinc-900 bg-[#FFB830] px-3 -mx-3 py-0.5 w-fit mb-6">
      {children}
    </h2>
  );
}

function EntryHeader({ title, org, dates }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
      <p className="font-medium text-zinc-900 dark:text-zinc-100">
        {title}
        {org && <span className="text-teal-500"> &middot; {org}</span>}
      </p>
      {dates && (
        <p className="text-sm text-zinc-500 dark:text-zinc-400 shrink-0">{dates}</p>
      )}
    </div>
  );
}

export default function CV() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
        Avvai Ketheeswaran
      </h1>
      <p className="text-zinc-500 dark:text-zinc-400 mb-6">
        Vancouver, BC &middot;{' '}
        <a
          href="mailto:avvai.kethees@gmail.com"
          className="text-teal-500 hover:text-teal-400 transition-colors"
        >
          avvai.kethees@gmail.com
        </a>
      </p>
      <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-12">{summary}</p>

      <section className="mb-12">
        <SectionHeading>Experience</SectionHeading>
        <div className="ml-1.5 pl-6 border-l-2 border-teal-500/30 space-y-8">
          {experience.map((item) => (
            <div key={item.title + item.org} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-[#FFB830] ring-4 ring-white dark:ring-zinc-900"
              />
              <EntryHeader title={item.title} org={item.org} dates={item.dates} />
              {item.meta && (
                <p className="text-sm italic text-zinc-500 dark:text-zinc-400 mt-0.5">{item.meta}</p>
              )}
              {item.details.length > 0 && (
                <ul className="mt-2 space-y-1 list-disc list-outside ml-5 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
              {item.projects && (
                <>
                <p className="mt-4 ml-5 mb-1 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  Examples of Projects
                </p>
                <div className="ml-5 divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
                  {item.projects.map((p) => (
                    <details key={p.name} className="group">
                      <summary className="flex items-center gap-2 py-2 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-teal-500 dark:hover:text-teal-400 transition-colors">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="shrink-0 text-teal-500 transition-transform group-open:rotate-90"
                          aria-hidden="true"
                        >
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                        {p.name}
                      </summary>
                      <p className="pb-3 pl-6 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {p.body}
                      </p>
                    </details>
                  ))}
                </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <SectionHeading>Community & Other Work</SectionHeading>
        <div className="space-y-5">
          {community.map((item) => (
            <div key={item.title}>
              <EntryHeader title={item.title} dates={item.dates} />
              <p className="mt-1 text-zinc-600 dark:text-zinc-400 leading-relaxed">{item.details}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <SectionHeading>Education</SectionHeading>
        <div className="space-y-3">
          {education.map((item) => (
            <EntryHeader key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading>Skills</SectionHeading>
        <dl className="space-y-3">
          {skills.map((s) => (
            <div key={s.label} className="sm:grid sm:grid-cols-[11rem_1fr] sm:gap-4">
              <dt className="font-medium text-zinc-900 dark:text-zinc-100">{s.label}</dt>
              <dd className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
