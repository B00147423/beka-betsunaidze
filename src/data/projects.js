const play = "https://play.google.com/store/apps/details?id=com.bekabets.gymtracker";
const tr = [
 ["/projects/tracket-original-1.jpg","Tracket home screen"],
 ["/projects/tracket-original-2.jpg","Tracket workout planner"],
 ["/projects/tracket-original-3.jpg","Tracket workout logging"],
 ["/projects/tracket-original-4.jpg","Tracket workout history"],
 ["/projects/tracket-original-5.jpg","Tracket progress tracking"]
];
export const projects = [
 {
  slug:"tracket", name:"Tracket", subtitle:"Gym Log & Planner", category:"Mobile · Full-stack", status:"Published on Google Play", fact:"100+ downloads", factNote:"Google Play listing, December 2026",
  summary:"An Android app for planning workouts, logging training sessions and tracking progress over time.",
  stack:["React Native","Expo","Supabase","PostgreSQL"], link:play, linkText:"View on Google Play",
  images:tr, 
  challenge:"Make workout planning, session logging and progress history feel like one consistent workflow while keeping user-specific training records accurate.",
  implementation:["Built personalised workout plans and logging for sets, reps and weights.","Designed persistent session history, personal records and exercise progression.","Collected closed-beta feedback and iterated on onboarding and workout logging before release."],
  outcome:"Independently took the app from initial design through development, testing and public release on Google Play.",
  diagram:[["React Native / Expo","Mobile application"],["Supabase","Application data services"],["PostgreSQL","Persistent workout records"]]
 },
 {
  slug:"guessio", name:"GuessIO", subtitle:"Twitch multiplayer drawing game", category:"Real-time · Backend", status:"Local-development project", fact:"~20,000 simulated users", factNote:"Locust load-test chart in the project repository; not production traffic",
  summary:"A multiplayer drawing and guessing game where Twitch viewers join and participate through live chat.",
  stack:["TypeScript","Node.js","FastAPI","WebSockets","PostgreSQL","Docker"], link:"https://github.com/B00147423/GuessIO", linkText:"View source on GitHub",
  images:[["/projects/guessio-room.png","GuessIO streamer drawing room and tools"],["/projects/guessio-themes.png","GuessIO theme selection"],["/projects/guessio-colour.png","GuessIO drawing colour picker"]],
  challenge:"Synchronise drawing and room state across concurrent users and reconnects while coordinating browser, game server and backend services.",
  implementation:["Implemented a Node.js / TypeScript WebSocket game server supporting drawing synchronisation, stroke replay, undo and reconnect recovery.","Built a FastAPI backend for authentication, word themes and room metadata with PostgreSQL.","Integrated Twitch OAuth and IRC commands; containerised services with Docker Compose."],
  outcome:"The repository includes a Locust load-test chart showing a run approaching 20,000 simulated concurrent users. Production HTTPS/WSS and persisted leaderboard scores remain future work.",
  diagram:[["Browser client","JavaScript / Canvas"],["WebSocket game server","Node.js / TypeScript · Twitch IRC"],["FastAPI","REST / OAuth / metadata"],["PostgreSQL","Application data"]], benchmark:"/projects/guessio-load-test.png"
 },
 {
  slug:"jigsaw", name:"Jigsaw", subtitle:"Collaborative puzzle platform", category:"Real-time · Full-stack", status:"Completed project",
  summary:"An online puzzle game with collaborative and competitive modes, live scoring and shared game state.",
  stack:["Django","Django Channels","JavaScript","WebSockets","PostgreSQL","Docker"], link:"https://github.com/B00147423/DjangoProject",linkText:"View source on GitHub",
  images:[["/projects/jigsaw-collaborative.webp","Collaborative match in progress with shared puzzle board, participants, move counter and live chat"],["/projects/jigsaw-versus.webp","Competitive match showing both players’ puzzle boards and live move counts"],["/projects/jigsaw-dashboard.webp","Puzzle collection with category filters and custom puzzle creation"]],
  challenge:"Prevent conflicting puzzle-piece moves when multiple players interact concurrently and keep game state aligned across clients.",
  implementation:["Implemented server-side piece locking and real-time shared game state.","Built collaborative and 1v1 competitive puzzle modes with live scores and persistent sessions.","Used Django Channels, PostgreSQL and Docker for the application stack."],
  outcome:"A working multiplayer puzzle platform with authentication, score tracking, game history and multiple difficulty options. Screenshots show the application running locally with demo players, including actual collaborative and competitive puzzle moves.",
  diagram:[["Player browsers","Puzzle interactions"],["Django Channels","WebSocket events / piece locking"],["Django API","Sessions / scoring"],["PostgreSQL","Persistent state"]]
 },
 {
  slug:"tile2dengine", name:"Tile2DEngine", subtitle:"2D game engine & editor", category:"C++ · Graphics", status:"In development",
  summary:"A custom C++ and OpenGL 2D engine with a dockable level editor, terrain tools, sprite-sheet editing and scene playback.",
  stack:["C++","OpenGL","Dear ImGui","GLFW","JSON"],link:"https://github.com/B00147423/Tile2DEngine",linkText:"View source on GitHub",
  images:[["/projects/tile2d-editor.webp","Level editor with grid-based terrain, scene settings and sprite selection"],["/projects/tile2d-performance.webp","Live rendering diagnostics showing frame timing, sprite counts and draw calls"],["/projects/tile2d-animation.webp","Animation controls, sprite-sheet selection and saved scene browser"]],
  challenge:"Keep editor operations independent of rendering and persistence while supporting fast iteration on tile-based scenes.",
  implementation:["Built a dockable editor with grid-based placement, terrain brush, rectangle, bucket and 47-mask autotiling tools.","Implemented scene selection, grouped undo and redo, camera controls and OpenGL rendering.","Designed binary map files with readable JSON companions, and shared scene playback between the editor and standalone game."],
  outcome:"An interactive C++ editor with scene editing, in-editor play and stop preview, sprite-sheet tools, and live rendering diagnostics. The screenshots are captured from the running editor.",
  diagram:[["ImGui editor","Editing / camera input"],["Scene state","Tiles / entities"],["OpenGL renderer","GPU draw pipeline"],["Serialization","Binary / JSON"]]
 }
];
export const skills = {
 "Languages":["Python","C++","JavaScript","TypeScript"],
 "Backend & APIs":["FastAPI","Django","REST APIs","WebSockets"],
 "Frontend & mobile":["React","Next.js","React Native"],
 "Data":["PostgreSQL","MySQL","MongoDB","SQL"],
 "Testing":["Selenium WebDriver","Postman","API testing","Automated testing"],
 "Tools & delivery":["Git","Docker","Linux","GitHub Actions","Jenkins","CMake"]
};
