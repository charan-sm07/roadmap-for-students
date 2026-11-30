![Roadmap for Students — choose a goal, map the topics, track progress](./learning-path.svg)

Turn a learning goal into a visual study plan. Choose your experience level, weekly time commitment and preferred learning style, then work through the topics one at a time.

**[Open the app](https://roadmap-for-students.vercel.app)** · [Roadmap generator](./src/lib/roadmapGenerator.js) · [Interactive graph](./src/components/RoadmapGraph.jsx)

## Try a study session

1. **Plan.** Open the generator and enter a goal. The app builds a phased roadmap with topics and resource links.
2. **Study.** Open a topic, follow a resource and keep your own notes. Use a focus timer, quiz or flashcards to review.
3. **Track.** Mark topics complete and revisit the dashboard to see your progress.

The roadmap generator runs in the browser. Zustand persists study data in local storage, so return using the same browser and device. The quiz and flashcard helpers use local templates.

## Run locally

From the repository root, with Node.js 20+ and npm installed:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. For a production build and local preview:

```sh
npm run build
npm run preview
```

## Inside the project

| Part | Where to look |
| --- | --- |
| Page routes and navigation | [App.jsx](./src/App.jsx) |
| Learning paths and resource selection | [roadmapGenerator.js](./src/lib/roadmapGenerator.js) |
| Graph, notes and study tools | [components](./src/components/) |
| Progress and browser persistence | [useRoadmapStore.js](./src/store/useRoadmapStore.js) |

Built with React, Vite, React Flow, Zustand and Tailwind CSS.
