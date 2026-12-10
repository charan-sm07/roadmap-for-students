# Pathfolio · Roadmap for Students

Build a weekly learning plan, find study resources and keep a record of what you have practised. **[Try the frontend learning path](https://roadmap-for-students.vercel.app/demo)** or [create your own roadmap](https://roadmap-for-students.vercel.app/generate).

## Try a study session

1. Open the demo, pick a weekly time budget and choose **Start this path** to save the frontend syllabus to your workspace.
2. Open the first phase, mark a topic complete and add a note. Write a line such as `Semantic HTML: markup that describes the meaning of content` to turn it into a question-and-answer flashcard.
3. Take a topic quiz or use the study coach for practice and recall prompts. Switch to **Graph** for a visual overview.
4. Visit **My workspace** or the insights page to see saved progress, quiz points and measured focus time. Use **Share** to give someone the syllabus, or download a Markdown or PDF copy.

## Student workspace

- **Path library** includes four project-based tracks in frontend development, data analytics, product design and Python. Search by lesson or filter by discipline. Each track pairs six practice assignments with reference material and a final project.
- **Weekly planner** schedules independent study or lessons from saved paths. Move sessions between dates, adjust their duration and mark them complete. The weekly total reflects your changes.
- **My workspace** shows saved roadmaps and completion. **My notebook** lets you search your lesson notes across paths.
- The responsive overview includes a resume shortcut, keyboard navigation and a light or dark theme. Previous roadmaps continue to use the existing browser storage.

## Earlier improvements

- Added a demo and shareable syllabus preview. Recipients choose whether to save their own copy. Personal notes and completion history are excluded from the link.
- Added distinct curricula for web development, Python, API development, analytics and product design. Other subjects receive a general learning sequence. Experience level, resource format and weekly hours affect the plan.
- Made templates usable as a guest, added topic search and an empty-results message, and added mobile navigation.
- Replaced the simulated login with an optional device-local display name. Existing study records use the same browser storage key.
- Replaced sample leaderboard rankings with actual study points. Focus hours come from completed focus sessions. Flashcards use current notes, and quizzes include subject-specific questions where available.
- Added direct routing on Vercel for the dashboard, demo and shared links.

## Data and study tools

Plans, notes and progress are stored in this browser on this device. Clearing site data removes them. The app has no server account or cross-device sync. The coach and quizzes run from local study material without an external AI service. The focus timer runs while the page is open.

## Run locally

Use Node.js 20 or later. Run `npm ci` and `npm run dev`. Use `npm run build` for a production build and `npm run preview` to serve it.

Built with React, Vite, Zustand, React Flow and Tailwind CSS.
