# How to run the app

1. Install the packages once: `npm ci`
2. Start: `npm run dev`, then open http://localhost:5173
3. Tests: `npm test`. Type check: `npm run typecheck`. Build for publishing: `npm run build`

Ask devops to do this for you: "Поручи devops запустить приложение" / "Հանձնարարիր devops-ին գործարկել հավելվածը".

Stop: press Ctrl+C in the terminal where the app runs. If it runs in the background, find it with `lsof -nP -iTCP:5173 -sTCP:LISTEN` and stop that process with `kill <PID>`.
