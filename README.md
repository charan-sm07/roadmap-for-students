# Roadmap for Students

Build a weekly learning plan, find study resources and keep a record of what you have practised. **[Try the interactive React demo](https://roadmap-for-students.vercel.app/demo)** or [create your own roadmap](https://roadmap-for-students.vercel.app/generate).

## Try a study session

1. Open the demo and choose **Start demo roadmap**. It gives you a personal copy of a six-hour-per-week React plan.
2. Open the first phase, mark a topic complete and add a note. Write a line such as `Semantic HTML: markup that describes the meaning of content` to turn it into a question-and-answer flashcard.
3. Take a topic quiz or use the study coach for practice and recall prompts. Switch to **Graph** for a visual overview.
4. Visit **My plans** or the dashboard to see saved progress, quiz points and measured focus time. Use **Share** to give someone the syllabus, or download a Markdown or PDF copy.

## What changed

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
