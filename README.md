# i,Am creative

AI-powered creative studio for Indonesian content creators.

## Features
- Generate video scripts and dialogue
- Create scene-by-scene storyboards
- Generate image and video prompts
- Create captions and hashtags
- Responsive web interface for mobile and desktop

## Run locally
1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Set `OPENAI_API_KEY` in your environment.
4. Run `npm start`.
5. Open `http://localhost:3000`.

## Deploy to Render
Create a new **Web Service** from this GitHub repository.
- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`
- Add environment variable `OPENAI_API_KEY` using your own API key.
- Optional: `OPENAI_MODEL` = `gpt-4o-mini`

Never put API keys in frontend files or commit them to GitHub.
