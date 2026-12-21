// Single source of truth for every project.
// Used by the Projects page (app/projects/page.js) and the landing page (app/page.js).
// How to add a project:
//  - date:     "YYYY-MM" or "YYYY" (used for sorting AND shown on the card)
//  - dateLabel: optional text to show instead, e.g. "Spring 2026"
//  - featured: true to highlight it
//  - slug:     only for featured projects that have a case-study page
//              (content goes in app/projects/case-studies/, registered in its index.js)
//  - link:     optional; the button only shows up if there is one
//  - linkLabel: optional button text (defaults to "Play on itch.io")
//  - poster:   optional still image shown before a video plays
export const projects = [
  {
    id: 13,
    title: "Liminal",
    slug: "liminal", // has a case-study page at /projects/liminal
    date: "2026", // used for sorting
    dateLabel: "Spring 2026", // shown on the card instead of the raw date
    event: "CMU ETC",
    featured: true,
    engine: "Unity",
    language: "C#",
    roles: ["Programmer", "Producer"],
    team: ["Max Zhou", "Moe Aguilar", "Autumn Chan", "Fay Li", "Ben Morris", "Max Zhang"],
    description:
      "A 15-minute multi-room mixed reality experience for Meta Quest 3, played across the ETC's third floor. Built for Jesse Schell of Schell Games.",
    // image: "/assets/LiminalThumb.png", // TODO: add a thumbnail (or a `video`) for the card
    category: "School Projects",
  },
  {
    id: 12,
    title: "Moooove It!",
    date: "2025-11",
    event: "Building Virtual Worlds",
    engine: "Unity",
    language: "C#",
    roles: ["Producer", "Programmer"],
    team: ["Max Zhou", "Frieda Hong", "Riya Kanani", "Quin Xu", "Christina Yin"],
    description:
      "A 5-person local multiplayer 3D game focused on balancing counterobjectives. Showcased at the ETC Fall Festival.",
    video: "/assets/MooooveItDemo.mp4",
    category: "School Projects",
  },
  {
    id: 11,
    title: "Skedoggle",
    date: "2025-10",
    event: "Building Virtual Worlds",
    engine: "Unity",
    language: "C#",
    roles: ["Programmer"],
    team: ["Max Zhou", "Martin Baker", "Boxuan Li", "Esther Jeon", "Ruohao Jing"],
    description:
      "A 3D game focused on controlling project scope. Designed and built in a week.",
    video: "/assets/SkedoggleDemo.mp4",
    category: "School Projects",
  },
  {
    id: 10,
    title: "Wizard of Weather",
    date: "2025-10",
    event: "Building Virtual Worlds",
    engine: "Unity",
    language: "C#",
    roles: ["Programmer"],
    team: ["Max Zhou", "Alvin Li", "Cheryl Wang", "Eyana Yan", "Gamma Zheng"],
    description:
      "A 3D Virtual Reality (VR) game focused on guiding players through indirect control. Theme: Control the weather.",
    video: "/assets/WizardofWeather.mp4",
    category: "School Projects",
  },
  {
    id: 9,
    title: "Horsepital",
    date: "2025-09",
    event: "Building Virtual Worlds",
    engine: "Unity",
    language: "C#",
    roles: ["Programmer"],
    team: ["Max Zhou", "Chufan Chen", "Mingrui Xu", "Agnes Zhang", "Ailun Zhou"],
    description:
      "A 3D game focused on creating an intuitive interface for players. Theme: Shoeing a horse.",
    video: "/assets/Horsepital.mp4",
    category: "School Projects",
  },
  {
    id: 8,
    title: "Cosmic Fruit Loops",
    date: "2025-08",
    event: "GMTK 2025",
    engine: "Godot",
    language: "GDScript", // TODO: confirm (GDScript or C#?)
    roles: ["Programmer"],
    team: ["Max Zhou", "Meggie Cheng", "Ariz Taqvi", "CJ Kim"],
    description:
      "A 2D puzzle game where the goal is to surround fruit with a snake's body in unique ways. Rated in the top 3% of 9500 entries for popularity. Theme: Loop.",
    image: "/assets/CosmicLoopsBanner.png",
    link: "https://tauntyazagoos.itch.io/cosmic-fruit-loops",
    category: "Game Jams",
  },
  {
    id: 7,
    title:
      "That Time I Got Reincarnated as a Gun and Had to Buy People to Protect My House",
    date: "2025-01",
    event: "Pirate Jam 16",
    engine: "Godot",
    language: "GDScript", // TODO: confirm (GDScript or C#?)
    roles: ["Programmer"],
    team: ["Max Zhou", "Meggie Cheng", "Ariz Taqvi", "Carlos Camacho"],
    description:
      "A 3D voxel art tower defense where the main character summons human turrets to fight weapons. Theme: You are the weapon.",
    image: "/assets/DrkpHg.png",
    link: "https://tauntyazagoos.itch.io/that-time-i-got-reincarnated-as-a-gun-and-had-to-buy-people-to-protect-my-house",
    category: "Game Jams",
  },
  {
    id: 6,
    title: "Bleep Bloop",
    date: "2024-10",
    event: "Proc Game Jam 2024",
    engine: "Godot",
    language: "GDScript", // TODO: confirm (GDScript or C#?)
    roles: ["Programmer"],
    team: ["Max Zhou", "Meggie Cheng", "Ariz Taqvi"],
    description:
      "A procedurally generated music maker utilizing Conway's Game of Life.",
    video: "/assets/BleepBloop.mp4",
    link: "https://tauntybird.itch.io/bleep-bloop",
    linkLabel: "Download on itch.io",
    category: "Game Jams",
  },
  {
    id: 5,
    title: "Look Sharp, Major!",
    date: "2024-08",
    event: "GMTK Game Jam 2024",
    engine: "Godot",
    language: "GDScript", // TODO: confirm (GDScript or C#?)
    roles: ["Programmer"],
    team: ["Max Zhou", "Meggie Cheng", "Ariz Taqvi"],
    description:
      "A bullet hell inspired by Vampire Survivors to the tune of 'In the Hall of the Mountain King' by Edvard Grieg. Theme: Built to scale.",
    image: "/assets/LSMajor.png",
    link: "https://tauntyazagoos.itch.io/look-sharp-major",
    category: "Game Jams",
  },
  {
    id: 4,
    title: "Dew",
    date: "2024-05",
    event: "Pixel Game Jam 2024",
    engine: "Godot",
    language: "GDScript", // TODO: confirm (GDScript or C#?)
    roles: ["Programmer"],
    team: ["Max Zhou", "Meggie Cheng", "Ariz Taqvi"],
    description:
      "A puzzle platformer where you can utilize form transformations to solve puzzles. Theme: Aqua.",
    image: "/assets/DewBanner.png",
    link: "https://tauntyazagoos.itch.io/dew",
    category: "Game Jams",
  },
  {
    id: 3,
    title: "Digi Physica",
    date: "2022",
    event: "Senior design project, UT Austin",
    // no engine or language: this one was hardware + image processing
    roles: ["Programmer"],
    team: ["Max Zhou", "Amy Chang", "Julian Wang", "Kellan Cervany", "Kristen Erlon"],
    description:
      "An arm sleeve combining hardware sensors and digital image processing to facilitate remote physical therapy.",
    video: "/assets/DigiPhysi.mp4",
    category: "School Projects",
  },
  {
    id: 2,
    title: "DASH",
    date: "2017",
    engine: "GameMaker Studio",
    language: "GML",
    roles: ["Programmer"],
    team: ["Max Zhou", "Meggie Cheng", "Ariz Taqvi"],
    description:
      "Won 10th place at the FBLA Nationals Computer Game & Simulation Programming competition. Game code, graphics, music, and design are all original work by the team.",
    video: "/assets/DASHDemo.mp4",
    category: "Personal Projects",
  },
  {
    id: 1,
    title: "Sweet Dreams",
    date: "2016",
    engine: "GameMaker Studio",
    language: "GML",
    roles: ["Programmer"],
    team: ["Max Zhou", "Meggie Cheng", "Ariz Taqvi"],
    description:
      "Game code, graphics, music, and design are all original work by the team.",
    video: "/assets/SweetDreamsDemo.mp4",
    category: "Personal Projects",
  },
];
