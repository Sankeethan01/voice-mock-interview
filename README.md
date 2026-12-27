# SkillChat AI: Voice Mock Interview

Practice tech interviews by talking to an AI coach. SkillChat AI runs a spoken, 10-question mock interview in the browser, shows a live transcript, and lets you take that transcript away for detailed feedback.

It is built for fresh CS and IT graduates preparing for entry-level roles.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![ElevenLabs](https://img.shields.io/badge/Voice-ElevenLabs-black)

## Features

- **Real-time voice interview** with an ElevenLabs conversational agent
- **Four career tracks:** Software Engineering, Quality Assurance, DevOps, and IT Project Management
- **Structured session:** 2 introductory, 3 role-specific, and 5 behavioral (STAR method) questions
- **Spoken coaching:** short feedback after each answer and a fuller review at the end
- **Live transcript** alongside the conversation
- **Animated 3D orb** that reacts when the coach is speaking, built with a custom Three.js shader
- **Microphone mute** and the option to end the session at any time
- **Transcript export:** copy it, download it as `.txt`, or copy it with a ready-made feedback prompt for any AI assistant
- **No sign-up** and no application database

The question structure and coaching style come from the agent's system prompt, so they depend on [setting up the agent](#2-create-the-elevenlabs-agent) with the prompt in this repo.

## How it works

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant API as Next.js API
    participant EL as ElevenLabs

    User->>Browser: Start Interview
    Browser->>User: Request microphone access
    Browser->>API: GET /api/signed-url
    API->>EL: Request signed URL (with secret API key)
    EL-->>API: Signed URL
    API-->>Browser: Signed URL
    Browser->>EL: Open WebSocket session
    EL-->>Browser: Coach audio and transcript messages
    User->>Browser: End Interview
    Browser->>User: Transcript with copy and download options
```

The ElevenLabs API key stays on the server. The browser only receives a signed URL for the session.

The interview page moves through four states: `lobby` → `connecting` → `active` → `ended`.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript 5 (strict mode) |
| Styling | Tailwind CSS v4, shadcn/ui |
| Voice agent | ElevenLabs Conversational AI (`@elevenlabs/react`) |
| 3D graphics | Three.js, React Three Fiber |
| Feedback API | Hugging Face Inference, `Qwen/Qwen2.5-72B-Instruct` |
| Icons | Hugeicons |

## Getting started

### Prerequisites

- Node.js 20.9 or later
- An [ElevenLabs](https://elevenlabs.io) account and API key
- A microphone and a modern browser
- Optional: a [Hugging Face](https://huggingface.co/settings/tokens) token, only for the feedback endpoint

### 1. Clone and install

```bash
git clone https://github.com/Sankeethan01/voice-mock-interview.git
cd voice-mock-interview
npm install
```

### 2. Create the ElevenLabs agent

1. Create a conversational agent in the ElevenLabs dashboard.
2. Copy the contents of [`SYSTEM_PROMPT.md`](./SYSTEM_PROMPT.md) into the agent's system prompt.
3. Choose a voice and a first message.
4. Copy the agent ID.

The app does not load `SYSTEM_PROMPT.md` at runtime. If you change the file, update the agent in the dashboard too.

### 3. Set environment variables

Create a `.env.local` file in the project root:

```env
ELEVENLABS_API_KEY=your_elevenlabs_api_key
ELEVENLABS_AGENT_ID=your_agent_id

# Optional: only used by /api/generate-feedback
HF_TOKEN=your_hugging_face_token
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `ELEVENLABS_API_KEY` | Yes | Requests signed URLs from ElevenLabs |
| `ELEVENLABS_AGENT_ID` | Yes | Identifies your interview agent |
| `HF_TOKEN` | No | Authenticates the feedback endpoint |

`.env*` files are ignored by Git. Never commit your keys.

### 4. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), select **Start Interview**, and allow microphone access.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## API routes

### `GET /api/signed-url`

Returns a signed URL for starting an ElevenLabs session.

```json
{ "signedUrl": "wss://..." }
```

### `POST /api/generate-feedback`

Scores a transcript and returns structured feedback. This endpoint is implemented but **not yet connected to the interface**.

Request:

```json
{ "transcript": "[Coach]\nTell me about yourself...\n\n[You]\n..." }
```

Response:

```json
{
  "feedback": {
    "overallScore": 7,
    "summary": "...",
    "categories": {
      "technicalKnowledge": { "score": 7, "feedback": "..." },
      "communication": { "score": 8, "feedback": "..." },
      "starMethod": { "score": 6, "feedback": "..." },
      "confidence": { "score": 7, "feedback": "..." }
    },
    "topStrengths": ["..."],
    "areasToImprove": ["..."],
    "actionableTips": ["..."]
  }
}
```

Both routes return `{ "error": "..." }` with a 4xx or 5xx status on failure.

## Project structure

```text
app/
  page.tsx                       Landing page
  interview/page.tsx             Interview flow and session state
  api/signed-url/route.ts        ElevenLabs signed URL endpoint
  api/generate-feedback/route.ts Transcript scoring endpoint
  layout.tsx                     Root layout, fonts, and metadata
  globals.css                    Theme tokens and custom utilities
components/
  interview-orb.tsx              Animated 3D orb
  transcript.tsx                 Live transcript
  end-screen.tsx                 Transcript export screen
  feedback-display.tsx           Score view (not yet connected)
  ui/                            shadcn/ui components
lib/utils.ts                     Class name helper
SYSTEM_PROMPT.md                 Prompt for the ElevenLabs agent
```

## Deployment

The app can be deployed to [Vercel](https://vercel.com/new) or any host that supports Next.js server routes. Add the environment variables in your host's settings, and serve the site over HTTPS because browsers require it for microphone access.

> [!WARNING]
> The API routes have no authentication or rate limiting. Add both before sharing a public deployment, or visitors could use up your ElevenLabs and Hugging Face credits.

## Privacy

The app has no database, analytics, or tracking, and keeps the transcript only in the browser's memory. Voice and conversation data are processed by ElevenLabs, whose retention depends on your agent and account settings. If you use the feedback endpoint, the transcript is also sent to Hugging Face.

## Roadmap

- [ ] Show AI scores and feedback in the app after each interview
- [ ] Add rate limiting to the API routes
- [ ] Add automated tests

## Author

**Sankeethan** · [GitHub @Sankeethan01](https://github.com/Sankeethan01)
