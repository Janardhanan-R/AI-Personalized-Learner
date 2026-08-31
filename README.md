# AI-Powered Personalized Learning Path Recommender

A prototype that onboards a learner, runs a 10-question skill assessment, then builds a prerequisite-aware learning path, resource recommendations, progress tracking, and an AI mentor.

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## OpenRouter

The API key is read **only on the Vite server** from `OPENROUTER_API_KEY` in `.env` (or your environment). It is not sent to the browser.

```
OPENROUTER_API_KEY=your_openrouter_api_key_here
VITE_OPENROUTER_MODEL=openai/gpt-4o-mini
```

If the key is missing or a request fails, the app shows a short error and continues in **Demo Mode** with built-in quizzes, analysis, resources, paths, and mentor replies.

Verify the live connection:

```bash
npm run verify:ai
```

## Flow

1. Onboarding (goal, domain, role, background, weekly hours)
2. 10-question domain quiz
3. Assessment result and skill gaps
4. Personalized resources + learning path
5. Progress, adaptive feedback, and AI mentor

Learner data is stored in `localStorage` only. Use **Reset My Learning Data** on the Profile page to start over.
