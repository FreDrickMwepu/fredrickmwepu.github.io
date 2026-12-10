// Everything about Fredrick that isn't a project lives here.
// Facts follow Fredrick's own corrections: "part of" (not "led") the FIRST Global team,
// and RoboCore is "designed and built in Zambia" (never "made" or "manufactured").

export const site = {
  name: 'Fredrick Mwepu',
  shortName: 'FM',
  role: 'Engineer and co-founder',
  headline: 'CAD, embedded hardware and robotics',
  location: 'Zambia',
  intro:
    "Computer engineering student at the Copperbelt University and co-founder of Plastal-Bot Builders. I design the circuit boards, the parts and the software behind RoboCore, a robotics kit designed and built in Zambia for classrooms.",
  description:
    'The work of Fredrick Mwepu, a creative engineer in Zambia: robots from the circuit board up, software that teaches them, design and experiments.',
  email: 'fredrickmwepu22@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/fredrick-mwepu-743110211/',
    github: 'https://github.com/FreDrickMwepu',
    youtube: 'https://www.youtube.com/@fredrickmwepu22',
    company: 'https://www.plastalbotbuilders.com',
  },
};

export type DisciplineId = 'electronics' | 'mechanical' | 'software' | 'robotics-ai' | 'design-media' | 'teaching';

export const disciplines: {
  id: DisciplineId;
  label: string;
  blurb: string;
  tools: string[];
}[] = [
  {
    id: 'electronics',
    label: 'Electronics',
    blurb: 'Schematics, 4-layer boards, and the patient part: bringing them to life on the bench.',
    tools: ['KiCad', 'ESP32', 'Motor drivers', 'IMUs and sensors'],
  },
  {
    id: 'mechanical',
    label: 'Mechanical',
    blurb: "Parts designed around how they'll be printed, cut and put together, so the model and the real thing agree.",
    tools: ['Fusion 360', 'FDM and resin', 'Laser cutting', 'DFM'],
  },
  {
    id: 'software',
    label: 'Software',
    blurb: 'Desktop apps, firmware and web tools that learners and teams actually use.',
    tools: ['Flutter', 'C++', 'Python', 'TypeScript'],
  },
  {
    id: 'robotics-ai',
    label: 'Robotics and AI',
    blurb: 'Simulation and control: teaching robots their skills before they ever touch the floor.',
    tools: ['MuJoCo', 'Reinforcement learning', 'Workers AI'],
  },
  {
    id: 'design-media',
    label: 'Design and media',
    blurb: 'Renders, video and interactive visuals that make hardware easy to understand.',
    tools: ['Blender', 'Figma', 'TouchDesigner'],
  },
  {
    id: 'teaching',
    label: 'Teaching',
    blurb: 'Workshops, video courses and clubs that turn curious people into builders.',
    tools: ['Workshops', 'Video tutorials', 'Mentoring'],
  },
];

// The work, grouped by what it is (each project's `group`), in page order
export const workGroups = [
  { id: 'robots', title: 'Robots', line: 'Things that roll, balance and grip, designed part by part until they could stand on their own wheels.' },
  { id: 'boards', title: 'Boards and machines', line: "The parts you don't see in the photos: circuit boards, CAD models and pieces I printed or laser cut, plus machines I modelled for other people." },
  { id: 'software', title: 'Software', line: "Code that people actually use: an app that takes learners from blocks to real C++, a page that tests boards in the browser, and our team's website." },
  { id: 'teaching', title: 'Teaching', line: 'Bootcamps, workshops and school visits. The work that matters most is the kind that gets someone else building.' },
  { id: 'design', title: 'Posters and design', line: 'Where the creative side gets loud: posters, identities and thumbnails for events, clubs and my own channels.' },
  { id: 'experiments', title: 'Experiments', line: 'No brief and no deadline. Things I made to learn a tool, or just to see what would happen.' },
] as const;

export const disciplineLabel = (id: string) => disciplines.find((d) => d.id === id)?.label ?? id;

export const proof = [
  { value: '8,000+', label: 'young people reached by initiatives I have been part of' },
  { value: 'Geneva 2026', label: 'AI for Good Youth Robotics Challenge, international finals' },
  { value: '100+', label: 'students in my CAD, PCB and AI workshops at Mukuba UniPod' },
  { value: '24 of 600+', label: 'fellows chosen for the Yango Pan-African STEM Fellowship' },
];

export const journey = [
  {
    year: '2022',
    title: 'FIRST Global Challenge, Geneva',
    text: "Part of Zambia's national robotics team, building our entry for an international competition.",
  },
  {
    year: '2024',
    title: 'Design engineer and lead instructor',
    text: 'At Plastal-Bot Builders: running robotics workshops and starting the design of RoboCore.',
  },
  {
    year: '2025',
    title: 'CAD intern, Mukuba UniPod',
    text: 'Daily CAD support for engineering students, a 30-video Fusion 360 course, and workshops that reached more than 100 students.',
  },
  {
    year: '2026',
    title: 'CBU Robotics Club',
    text: 'Bringing a dormant Festo automation line back to life and designing a digital scoreboard with the club.',
  },
  {
    year: '2026',
    title: 'AI for Good, Geneva',
    text: 'National winner with Plastal-Bot Builders, then the international finals in Geneva.',
  },
  {
    year: '2026',
    title: 'Yango Pan-African STEM Fellowship',
    text: 'One of 24 fellows from more than 600 applicants across six countries.',
  },
  {
    year: '2026',
    title: 'RoboCore goes public',
    text: 'The first V2 boards arrived in November and RoboCore had its first public showing at the ICTAZ Tech Fair in Lusaka.',
  },
];

export const cv = {
  profile:
    'Mechanical and hardware designer working daily in Fusion 360 and KiCad, from single parts and 4-layer boards to full robot assemblies. Most of my design work is manufacturing-led: I take parts through printing, resin and laser cutting myself, so process, fit and cost are decided while modelling, not afterwards.',
  experience: [
    {
      role: 'CAD intern',
      org: 'Mukuba University Innovation Pod (UniPod)',
      when: 'Nov 2025 – present',
      points: [
        'Daily CAD support for engineering students from second to fifth year: modelling to written briefs, reviewing their models and fixing design and print failures.',
        "Run and maintain the hub's fabrication equipment and prepare parts for printing.",
        'Co-ran a workshop series with the CBU Robotics Club (CAD and product design, embedded systems and PCB design, computer vision and AI) reaching more than 100 students.',
        'Recorded a 30-video Fusion 360 tutorial series for students to learn CAD on their own.',
        "Installed and configured Autodesk CAD across the hub's workstations.",
      ],
    },
    {
      role: 'Design engineer and lead instructor',
      org: 'Plastal-Bot Builders (co-founder)',
      when: 'Oct 2024 – present',
      points: [
        'Lead the mechanical and electronic design of RoboCore, from concept to working prototype.',
        'Designed the 4-layer ESP32-S3 RoboCore controller in KiCad and the robot in Fusion 360.',
        'Write the documentation: technical drawings, concept notes, budgets and pitch decks.',
        'Teach hands-on robotics workshops for young people.',
      ],
    },
    {
      role: 'Build team member',
      org: 'Zambia National Robotics Team, FIRST Global Challenge',
      when: 'Sep 2022 – Apr 2023',
      points: ["Part of the team that built Zambia's robot for the FIRST Global Challenge in Geneva."],
    },
  ],
  applied: [
    'Festo process control line: with the CBU Robotics Club, brought a dormant industrial automation training line back to life from its manuals and wiring diagrams, including running a Mitsubishi robot arm in manual mode.',
    'CAD automation: drive the Fusion 360 API through a Model Context Protocol server to generate and change parametric parts from written specs.',
  ],
  education: [
    {
      title: 'BEng, Computer Engineering',
      org: 'The Copperbelt University',
      when: 'Expected Oct 2027',
    },
  ],
  skills: [
    {
      group: 'CAD and mechanical',
      items: ['Fusion 360', 'Assemblies and joints', 'Technical drawings', 'DFM', 'Fits and tolerances'],
    },
    {
      group: 'Fabrication',
      items: ['Bambu Lab', 'Prusa', 'Formlabs', 'FDM', 'Resin / SLA', 'Laser cutting'],
    },
    {
      group: 'Electronics',
      items: ['KiCad', '4-layer PCBs', 'ESP32', 'Firmware', 'Motor drivers', 'LiPo and BMS'],
    },
    {
      group: 'Software',
      items: ['Python', 'C++', 'Flutter / Dart', 'TypeScript / Node.js', 'Java', 'C#', 'SQL', 'Git'],
    },
    { group: 'Robotics and AI', items: ['MuJoCo', 'Stable-Baselines3 (PPO)', 'Cloudflare Workers AI'] },
    { group: 'Visual', items: ['Blender', 'Figma', 'TouchDesigner'] },
  ],
  recognition: [
    { title: 'AI for Good Youth Robotics Challenge', text: 'National winner, international finals in Geneva', when: '2026' },
    { title: 'Yango Pan-African STEM Fellowship', text: '24 fellows from 600+ applicants across six countries', when: '2026' },
    { title: 'FEDEVEL', text: 'Featured the RoboCore circuit board as community project work', when: '2026' },
    { title: 'FIRST Global Challenge', text: "Bronze Judges' Award with Zambia's national team, Geneva", when: '2022' },
  ],
  certifications: [
    'C++, C#, JavaScript, SQL and web development fundamentals · Sololearn, 2023–2024',
    'Robot building · UI/UX foundations · Great Learning, 2022–2023',
    'EF SET English certificate · 2022',
  ],
};
