// Content for the Liminal case study page (/projects/liminal).
// The page template lives in app/projects/[slug]/CaseStudy.js.
//
// Images live in public/assets/liminal/. Any block with type "image" or "images" shows up
// in the article AND automatically joins the rolling carousel at the top of the page.
// Use `short` for the carousel's shorter caption.

export const liminal = {
  slug: "liminal",
  title: "Liminal",
  tagline:
    "A multi-room mixed reality experience where you play a field agent stabilizing two unstable rooms inside Carnegie Mellon's Entertainment Technology Center building.",

  // ---------- HEADER MEDIA ----------
  // The trailer is the first slide of the carousel. (Or use `youtube: "https://www.youtube.com/embed/VIDEO_ID"`.)
  media: {
    video: "/assets/LiminalTrailer.mp4",
    poster: "/assets/liminal/trailer-poster.jpg",
    youtube: "",
  },

  // Small "at a glance" panel under the title
  facts: [
    { label: "Platform", value: "Meta Quest 3 (passthrough mixed reality)" },
    { label: "Engine", value: "Unity, C#" },
    { label: "Role", value: "Programmer, Producer" },
    // `wide: true` makes a fact span the whole row instead of one third
    { label: "Team", value: "Max Zhou, Moe Aguilar, Autumn Chan, Fay Li, Ben Morris, Max Zhang", wide: true },
  ],

  summary:
    "Liminal is a mixed reality multi-room experience developed by a 6 person team over the Spring 2026 semester at Carnegie Mellon's Entertainment Technology Center. The client, Jesse Schell of Schell Games, wanted a team to discover whether or not multi-room mixed reality is viable with current technology. Our primary deliverable was a 15 minute linear interactive experience, where the player moves through multiple physical rooms while interacting with both real and virtual elements.",

  // The three cards under the summary
  highlightsHeading: "What I worked on",
  highlights: [
    {
      title: "Multiroom tracking",
      text: "On its own, virtual content in mixed reality (MR) drifts up to about a foot and tens of degrees when guests leave and re-enter rooms. I helped to build and compare two fixes: ArUco fiducial markers with OpenCV, and Meta spatial anchors.",
    },
    {
      title: "Custom occlusion",
      text: "Passthrough video can't hide virtual objects behind real walls, and Meta's built-in tools don't cover multiple rooms. I co-developed a passthrough shader and a doorway-and-stencil technique to overcome this.",
    },
    {
      title: "Interactive Physical Props",
      text: "I helped integrate custom microcontrollers and sensors into everyday objects, allowing guests to interact with virtual elements through a physical clock, plant pot, and painting frame.",
    },
  ],

  sections: [
    {
      id: "experience",
      heading: "The Experience",
      blocks: [
        {
          type: "image",
          src: "/assets/liminal/experience-map.png",
          dark: true, // shows the (transparent) map on a dark panel
          alt: "An isometric map of the rooms and hallways that make up the experience",
          caption: "A map of the experience.",
          short: "A map of the experience",
        },
        {
          type: "p",
          text: "Liminal takes place on the third floor of the ETC building. The guest is a newly hired field agent for an organization called LIMINAL, sent to investigate the disappearance of Jim, a student who pushed his mixed reality project, leaving two 'unstable' rooms behind. Guests put on a Meta Quest 3 headset in order to see the abnormalities in these 'unstable' rooms.",
        },
        {
          type: "p",
          text: "The guest's job is to investigate those rooms, stabilize the abnormalities and bring Jim back, accomplishing this by physically walking between real rooms while interacting with a mix of real and virtual objects.",
        },
        {
          type: "p",
          text: "The story takes inspiration from online horror like the Backrooms and SCP. Through the headset the LIMINAL organization gives you, you can see an alternate dimension overlapping the ETC where a student is trapped, and interact with strange objects straddling both worlds. Setting it in the real building meant we never had to explain away where we were, or ask guests to ignore the other students in the hallways.",
        },

        { type: "h3", text: "The Rooms" },

        { type: "h4", text: "Security Room" },
        {
          type: "p",
          text: "Sets up the story and gives the guest context and guidance.",
        },
        {
          type: "image",
          src: "/assets/liminal/security-room.jpg",
          alt: "Four virtual camera feeds hanging on a wall beside a stairwell, seen through the headset",
          caption: "The security room as seen through the headset, with virtual camera feeds on the wall.",
          short: "Security room: virtual camera feeds",
        },

        { type: "h4", text: "Painting Room" },
        {
          type: "p",
          text: "A physical frame sits behind a virtual wall, with a virtual painting aligned to a hole in the frame. The guest sticks their head through the painting and finds a 3D, physical version of it. Rearranging the physical pieces rearranges the virtual painting too, using a hidden camera.",
        },
        {
          type: "images",
          items: [
            {
              src: "/assets/liminal/painting-room.jpg",
              alt: "A wooden frame structure in a dark room with blue walls",
              label: "In the real world",
              short: "Painting room: the physical setup",
            },
            {
              src: "/assets/liminal/painting-room-virtual.jpg",
              alt: "The same room through the headset, with a virtual wall and a framed painting lit by a spotlight",
              label: "Through the headset",
              short: "Painting room through the headset",
            },
          ],
          caption:
            "The painting room as it exists in the real world (left) and through the headset (right), where a virtual wall and painting cover the physical frame.",
        },

        { type: "h4", text: "Clock and Plant Room" },
        {
          type: "p",
          text: "A virtual plant in a real pot is dead when you arrive. The guest rewinds time on a physical clock and watches the plant grow in reverse, physically waters it, then winds time forward again to watch it grow. A window is in the room in order to give the illusion that turning the clock actually makes time pass.",
        },
        {
          type: "images",
          items: [
            {
              src: "/assets/liminal/clock-room-day.jpg",
              alt: "The clock room with a glowing clock on the left, a potted plant on a table in the background and a virtual window showing daylight",
              label: "Day",
              short: "Clock room in daylight",
            },
            {
              src: "/assets/liminal/clock-room-night.jpg",
              alt: "The same room with the virtual window now showing a night scene",
              label: "Night",
              short: "Clock room at night",
            },
          ],
          caption:
            "The clock room at two different times. Note the plant in the background changing as the clock is turned, and the virtual window shifting from day (left) to night (right).",
        },

      ],
    },

    {
      id: "tracking",
      heading: "Tracking Across Rooms",
      blocks: [
        {
          type: "p",
          text: "Mixed reality headsets use their internal cameras and motion sensor data to track their position and rotation. However, moving around introduces small errors that accumulate over time, a phenomenon known as drift. In a single room, headsets are able to reference visual landmarks, such as corners and edges, to fix these errors. However, as users move between rooms, these landmarks are no longer visible, causing the headset to try and establish new reference points. When users return to their original room, the headset may fail to realign its reference points, causing virtual objects to appear displaced or rotated in physical space.",
        },
        {
          type: "images",
          carousel: false, // not in the rolling header
          items: [
            {
              src: "/assets/liminal/drift-before.jpg",
              alt: "A black virtual cube sitting on top of a white sheet on a carpeted floor",
              label: "Before drift",
              short: "Drift: before",
            },
            {
              src: "/assets/liminal/drift-after.jpg",
              alt: "The same black cube now sitting off to the side of the white sheet",
              label: "After drift",
              short: "Drift: after",
            },
          ],
          caption:
            "Drift in action. A virtual cube is placed on a white sheet. Before drift (left) it sits on the sheet, and after drift builds up (right) it has slid away from it.",
        },
        {
          type: "p",
          text: "Our approach was to tie every virtual object to an anchor. Each virtual object starts hidden. When its anchor is detected or loaded, we adjust the object's transform to keep a constant offset from the anchor, then show it. That means our Unity scene is really a set of independent pieces floating in space, with their positions in the editor only approximated. We explored two kinds of anchors.",
        },

        { type: "h3", text: "Approach 1: fiducial markers (ArUco + OpenCV)" },
        {
          type: "p",
          text: "We posted ArUco tags (small QR-like markers) at known, fixed spots near the objects of interest, and utilized the OpenCV for Unity library in order to read the tags from the Meta Quest headset. When the headset sees a tag, it calculates the tag's pose relative to the camera, works out where it is in the world, and we move the relevant objects to match. We noticed a few things with this approach:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            { title: "Performance:", text: "Tag detection alone dropped the experience to about 25 FPS. Downscaling the image helped but hurt accuracy." },
            { title: "Accuracy:", text: "A close, head-on camera scan of an ArUco marker is extremely accurate to the millimeter, while a poor scan can be off by a foot or more. Unlike drift however, this error doesn't build as guests move between rooms. However, since guests are in charge of the headset and thereby the camera, we have little control over how well the camera can scan the marker." },
            { title: "Filtering:", text: "We tried interpolation, a moving average and Kalman filters, but they updated continuously so objects always looked like they were moving. We settled on averaging the first 20 detections and then moving the object once, so objects \"teleport\" into place." },
          ],
        },

        { type: "h3", text: "Approach 2: Meta spatial anchors" },
        {
          type: "p",
          text: "Spatial anchors are Meta's own system for connecting virtual content to physical points in space. While they're meant for single rooms, we found that they worked reasonably well across several rooms. By placing anchors at predefined locations throughout the building, we could position virtual objects relative to physical reference points. We noticed a few things with this approach:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            { title: "Performance:", text: "Because this was a built in feature to Meta Quests, we were able to achieve up to 60 FPS and no noticeable frame drops." },
            { title: "Accuracy:", text: "Spatial anchors usually drifted no more than 2 to 3 inches, and orientation never noticeably drifted." },
            { title: "Fragile:", text: "Taking off the headset mid-experience, walking while looking at the floor, going through a doorway, and sometimes just reopening the app could shift spatial anchors dramatically. This meant our whole scene could shift up to several inches at a time, just by a guest walking through a doorway. (Additionally, the spatial anchor data was saved to the build, not the headset, so uninstalling the app erased them, causing us to have to recalibrate everything again.)" },
          ],
        },

        { type: "h3", text: "Side By Side Comparison" },
        {
          type: "table",
          columns: ["", "Fiducial tracking", "Spatial anchors"],
          rows: [
            ["Average pose", "Static", "Drifts"],
            ["Pose variance", "High", "Low"],
            ["Processing time", "High", "Low"],
            ["Transferable between headsets", "Yes", "No"],
            ["Saves on reinstall", "Yes", "No"],
            ["Moves while the guest can see", "Yes", "Rarely"],
            ["Can get pose on initialization", "No", "Yes"],
            ["Anchors per virtual object", "Any number", "Only 1"],
          ],
        },
        {
          type: "p",
          text: "In the end, we ended up using the spatial anchor approach for our final guest experience. From a practical standpoint, what mattered more wasn't the tiny amount of accuracy error, but instead the performance benefits we got from using Meta's own APIs. Given more time, we'd want to try experimenting with better fiducial filters, a combined fiducial marker plus spatial anchor approach, and Meta's room-scan API (although it's unknown whether that could work across several rooms).",
        },
      ],
    },

    {
      id: "occlusion",
      heading: "Occlusion",
      blocks: [
        {
          type: "p",
          text: "Occlusion is when one object blocks another object from view. In mixed reality, virtual objects are drawn on top of the camera image, so a real wall can't hide a virtual object normally. Without a fix, this means that guests would be able to see every virtual object in the environment, including ones that are supposed to be in different rooms. In a similar manner, even the guest's own hand passing in front of a virtual object can break the illusion that something virtual is in a physical space.",
        },
        {
          type: "image",
          src: "/assets/liminal/occlusion-example.jpg",
          carousel: false, // not in the rolling header
          alt: "A virtual note reading \"Sprout needs 3 things: time, light, water\" drawn over the guest's real hand, with only a virtual hand outline appearing to touch it",
          caption:
            "Example of occlusion. The guest's physical hand seems to be reaching for the virtual note, but only the virtual hand is actually touching it. Normally, you would see your real hand on top of the note.",
        },
        {
          type: "p",
          text: "Meta's room-scale and depth APIs can handle this on a smaller scale, but we built our own solutions to work at a multi-room scale:",
        },
        {
          type: "list",
          items: [
            { title: "Occlusion shaders:", text: "We created a shader that displays camera passthrough instead of rendering a virtual surface. By placing planes with this material along physical walls, we could effectively hide virtual objects behind them." },
            { title: "Doorway stencils:", text: "Since spatial anchors drift independently, modeling entire hallways could introduce visible gaps between them. Instead, we used stencils to make virtual objects inside a room visible only through its doorways, removing the need to model most of the building." },
            { title: "Room detection:", text: "Once a guest entered a room, the doorway stencil was no longer needed. We modeled the bounds of each room and disabled its stencils when guests approached within 20 cm of entering, preventing virtual objects from flickering or disappearing during the transition." },
          ],
        },
        {
          type: "p",
          text: "Even with these solutions, we couldn't completely eliminate occlusion errors. However, we realized we could design the experience to account for this. For example, simply changing the direction a guest approaches could make occlusion mistakes significantly less noticeable.",
        },
        {
          type: "diagram",
          name: "sightline",
          caption:
            "Persons A and B walk toward a room with a virtual cube in its left corner. A approaches from the left and rounds the corner, so any doorway error shows briefly, if at all. B approaches head-on and sees the error along the whole hallway. Placing content and guests away from boundaries makes the same tech look far more convincing.",
        },
      ],
    },

    {
      id: "interactions",
      heading: "Physical props and interactions",
      blocks: [
        {
          type: "p",
          text: "The strongest interactions made the physical and virtual layers depend on each other. The painting frame and its pieces, the clock, and the plant pot weren't just decoration. Sensors and custom microcontrollers with 3D-printed housings sent their state back to the Quest experience, which responded in the virtual world.",
        },
        {
          type: "list",
          items: [
            { title: "Spatial interactions.", text: "Entering spaces, like leaning into the painting to cross a threshold." },
            { title: "Physical control interactions.", text: "The clock and pot change time, and sensors map to inputs." },
            { title: "Mixed interactions.", text: "A feedback loop where a physical action changes the virtual world, which then reacts back to the player." },
          ],
        },
        {
          type: "p",
          text: "Changing the physical world also changed the virtual one: the pieces in the virtual painting mirrored their physical counterparts, and the plant responded to both the clock hands and the watering. We also built a virtual pot that matches the real one, which lets the Quest relight the real object, and combined it with a blend of physical and virtual lighting. It often worked well enough that guests couldn't tell what was real and what was virtual, and some were surprised to learn certain objects were physical.",
        },
        {
          type: "p",
          text: "The clock evolved from an earlier door-threshold demo. Precisely aligning a threshold was too fragile with the drift and alignment error described above, so we wanted a tactile interaction that didn't need that precision. That's a good example of the project's pattern: a tracking limitation changed a design decision, and the design ended up stronger.",
        },
      ],
    },

    {
      id: "process",
      heading: "Process: from tech demo to experience",
      blocks: [
        {
          type: "p",
          text: "In the first half of the semester we explored the technology without a clear picture of the experience, and the result felt like a collection of prototypes. After halves we reframed the question from \"can we do multiroom?\" to \"what does multiroom do for the player?\" That pivot turned the rooms into one journey, and we adapted the story to the real ETC building instead of forcing a fictional museum onto it. Early on it was a backroom museum. Later it became about a missing student's project, with real glitches, deadlines and unfinished work as part of the world.",
        },
        {
          type: "two-col",
          left: {
            title: "What went well",
            items: [
              "A working multiroom MR system, stable enough for a continuous experience",
              "The post-halves pivot that connected the rooms into one story",
              "Story matched to the real physical space",
              "Playtesting that simplified interactions and clarified goals",
            ],
          },
          right: {
            title: "What I'd change",
            items: [
              "Find design clarity earlier, so less early tech exploration was thrown away",
              "Narrow the scope sooner so fewer interactions needed polish",
              "Add more to do during long walks between rooms",
              "Some interactions we cut (like the door threshold) were good ideas that our tech couldn't support reliably",
            ],
          },
        },
        { type: "h3", text: "What I took away" },
        {
          type: "list",
          items: [
            { title: "Tech needs context.", text: "Multiroom only became meaningful once it served a story." },
            { title: "Constraints are design inputs.", text: "Drift and occlusion shaped what we built, and designing around them beat fighting them." },
            { title: "Stability beats complexity.", text: "Small inconsistencies break immersion, so simple, forgiving interactions won over fragile, impressive ones." },
          ],
        },
      ],
    },
  ],

  // Shown right after "What I worked on". Just the numbers.
  outcome: {
    heading: "Outcome",
    stats: [
      { value: "30+", label: "guests played the 15-minute experience" },
      { value: "1 ft → 2–3 in", label: "worst-case drift, before and after anchoring content" },
      { value: "Schell Games", label: "received the experience and techniques for future MR work" },
    ],
  },

  // Shown near the bottom of the page, before the credits.
  contributions: {
    heading: "Personal Contributions",
    // TODO: replace the XXX placeholders with what you personally did on Liminal
    bullets: ["XXX", "XXX", "XXX"],
  },

  credits: [
    { label: "Team", value: "Max Zhou, Moe Aguilar, Autumn Chan, Fay Li, Ben Morris, Max Zhang" },
    { label: "Client", value: "Jesse Schell, Schell Games" },
    { label: "Instructor", value: "Dave Culyba" },
    { label: "Faculty consultant", value: "Vivian Shen" },
  ],
};