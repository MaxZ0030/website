// Content for the Liminal case study page (/projects/liminal).
// The page template lives in app/projects/[slug]/CaseStudy.js.

export const liminal = {
  slug: "liminal",
  title: "Liminal",
  tagline:
    "A multi-room mixed reality experience where you play a field agent stabilizing two unstable rooms inside Carnegie Mellon's Entertainment Technology Center building.",

  // ---------- VIDEO SLOT ----------
  // Fill in ONE of these and the placeholder box turns into a player:
  //   youtube: "https://www.youtube.com/embed/VIDEO_ID"
  //   video:   "/assets/Liminal.mp4"   (file in public/assets)
  media: {
    youtube: "",
    video: "",
    poster: "",
  },

  // Small "at a glance" panel under the title (6 facts = 2 rows of 3)
  facts: [
    { label: "Platform", value: "Meta Quest 3 (passthrough mixed reality)" },
    { label: "Engine", value: "Unity, C#" },
    { label: "Role", value: "Programmer, Producer" },
    { label: "Timeline", value: "Spring 2026 semester (15 weeks)" },
    { label: "Made at", value: "Carnegie Mellon Entertainment Technology Center" },
    { label: "Client", value: "Jesse Schell, Schell Games" },
  ],

  // The 30-second version for a skimming reader
  summary:
    "Liminal is a 15-minute, linear mixed reality experience for Meta Quest 3 that plays out across several real rooms on the third floor of the ETC building. A six-person team built it in one semester for Jesse Schell of Schell Games. The goal of the project was to discover whether or not multi-room mixed reality is viable with current technical limitations.",

  // The three cards under the summary
  highlightsHeading: "Under the hood",
  highlights: [
    {
      title: "Multiroom tracking",
      text: "On its own, virtual content in mixed reality (MR) drifts up to about a foot and tens of degrees when guests leave and re-enter rooms. We built and compared two fixes: ArUco fiducial markers with OpenCV, and Meta spatial anchors.",
    },
    {
      title: "Custom occlusion",
      text: "Passthrough video can't hide virtual objects behind real walls, and Meta's built-in tools don't cover multiple rooms. We built a passthrough shader and a doorway-and-stencil technique to overcome this.",
    },
    {
      title: "Physical props to make virtual magic",
      text: "Custom microcontrollers and sensors in 3D-printed housings sent input from a real clock, plant pot and painting frame back to the Quest to seamlessly blend two worlds.",
    },
  ],

  // Optional bullets about what *I* personally built. Add as many as you like.
  // The "My role" section only shows the list if it has items.
  myRole: {
    summary: "I was a programmer and producer on the six-person team.",
    bullets: [
      // "Example: Built the ... system that ...",
    ],
  },

  sections: [
    {
      id: "experience",
      heading: "The Experience",
      blocks: [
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
        {
          type: "list",
          items: [
            { title: "Security Room.", text: "Sets up the story and gives the guest context and guidance." },
            { title: "Painting Room.", text: "A physical frame sits behind a virtual wall, with a virtual painting aligned to a hole in the frame. The guest sticks their head through the painting and finds a 3D, physical version of it. Rearranging the physical pieces rearranges the virtual painting too, using a hidden camera." },
            { title: "Clock and Plant Room.", text: "A virtual plant in a real pot is dead when you arrive. The guest rewinds time on a physical clock and watches the plant grow in reverse, physically waters it, then winds time forward again to watch it grow. A window is in the room in order to give the illusion that turning the clock actually makes time pass." },
          ],
        },
        {
          type: "p",
          text: "Hallways connect the rooms, and a live actor travels with the guest, which turned out to matter more than we expected (more on that below).",
        },
      ],
    },

    {
      id: "tracking",
      heading: "The Technical Challenge: Tracking Across Rooms",
      blocks: [
        {
          type: "p",
          text: "Mixed reality headsets use their internal cameras and motion sensor data to track their position and rotation. However, moving around introduces small errors that accumulate over time, a phenomenon known as drift. In a single room, headsets are able to reference visual landmarks, such as corners and edges, to fix these errors. However, as users move between rooms, these landmarks are no longer visible, causing the headset to try and establish new reference points. When users return to their original room, the headset may fail to realign its reference points, causing virtual objects to appear displaced or rotated in physical space.",
        },
        {
          type: "p",
          text: "Rather than attempt a general-purpose fix for AR drift, we focused on a scenario common in location-based entertainment: the developer also controls the environment. That let us embed ArUco markers throughout the space, at known positions outside doors and near points of interest, so that when the headset sees one it can quickly recalibrate against the room.",
        },
        {
          type: "p",
          text: "Our approach was to tie every virtual object to an anchor. Each object starts hidden. When its anchor is detected or loaded, we adjust the object's transform to keep a constant offset from the anchor, then show it. That means our Unity scene is really a set of independent pieces floating in space. Their relative positions in the editor are only approximate. We explored two kinds of anchor.",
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
          text: "Spatial anchors are Meta's own system for connecting virtual content to physical points in space. While they're meant for single rooms, we found that they worked reasonably across several. We placed one spatial anchor on each marker and attached each virtual object to an anchor. Since the markers sit at known real-world locations, we could still measure distances from anchors to real objects. We noticed a few things with this approach:",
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
          text: "Occlusion means one object blocks another object from view. In mixed reality, virtual objects are drawn on top of the camera image, so a real wall can't hide a virtual object normally. Without a fix, this means that guests would be able to see every virtual object in the environment, including ones that are supposed to be in different rooms. In a similar manner, even the guest's own hand passing in front of a virtual object can break the illusion that something virtual is in a physical space.",
        },
        {
          type: "p",
          text: "Meta's room-scale and depth APIs handle part of this, but they don't extend to multiroom experiences. So we built our own.",
        },
        {
          type: "list",
          items: [
            { title: "Passthrough shader.", text: "A simple shader that, when applied to a virtual object, shows the passthrough image in that spot. Placing planes of it where walls are cuts holes that real geometry would cover." },
            { title: "The wall problem.", text: "Because different objects attach to different anchors that move independently, we couldn't model the wall between two doors as one plane. Any seam between anchors could open a gap you could see through." },
            { title: "Doorways and stencils.", text: "Instead we only track the doorways and use stencils so virtual objects in a room are drawn only through the doorway. Very few physical walls have virtual counterparts, and most of the Unity scene is empty space." },
            { title: "Stepping inside.", text: "Once a guest is in the room they're no longer looking through the doorway, so we model the room's bounds and switch the stencils off for that room. The switch needs to happen about 20 cm before they enter, or objects flicker." },
          ],
        },
        { type: "h3", text: "Design around the error" },
        {
          type: "p",
          text: "Occlusion can't be perfect, so we treated it as a design problem too. Three things decide how visible an error is: whether you can track the physical object at all, how big the virtual object is and how long it needs to be hidden, and the guest's line of sight. Errors only show when the line between the guest and the virtual object passes close to a boundary like a doorway.",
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
      id: "facilitation",
      heading: "The live actor as a system",
      blocks: [
        {
          type: "p",
          text: "Liminal wasn't fully automated, and that was a deliberate choice. A live actor onboarded guests, explained the world, guided attention, filled the walking time between rooms, gave hints and triggered moments at the right time. After playtest feedback, the actor stayed with the guest rather than leaving early, because maintaining clarity and flow mattered more than the feeling of being alone.",
        },
        {
          type: "p",
          text: "Manual control was often more reliable and more believable than automation. The takeaway for us: if an experience includes live performance, design the performer as part of the system, with control, information and clear cue points.",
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

  // Shown right after the "Under the hood" cards. Not in the jump links.
  outcome: {
    heading: "Outcome",
    stats: [
      { value: "30+", label: "guests played the 15-minute experience" },
      { value: "1 ft → 2–3 in", label: "worst-case drift, before and after anchoring content" },
      { value: "Schell Games", label: "received the experience and techniques for future MR work" },
    ],
    intro:
      "Designed several interactions that blend physical and virtual elements where guests often couldn't tell which objects were real.",
  },

  credits: [
    { label: "Team", value: "Max Zhou, Moe Aguilar, Autumn Chan, Fay Li, Ben Morris, Max Zhang" },
    { label: "Client", value: "Jesse Schell, Schell Games" },
    { label: "Instructor", value: "Dave Culyba" },
    { label: "Faculty consultant", value: "Vivian Shen" },
  ],
};
