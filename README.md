# Bob AI

Bob AI is a customizable AI chat assistant built with Node.js, Express, and the OpenAI API.

## Requirements

- Node.js 18 or newer
- An OpenAI API key

## Run locally

1. Download or clone this repository.
2. Open a terminal in the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Copy `.env.example` to a file named `.env`.
5. Put your API key in `.env`:

   ```env
   OPENAI_API_KEY=your_api_key_here
   OPENAI_MODEL=gpt-5-mini
   PORT=3000
   ```

6. Start Bob:

   ```bash
   npm start
   ```

7. Open http://localhost:3000.

## Important security notes

- Never put your API key in `public/index.html` or any browser-side JavaScript.
- Never commit your real `.env` file. It is excluded by `.gitignore`.
- API usage may incur charges. Ask a parent or guardian to help review account and billing settings before using a paid API.
- The chat history in this starter stays in the current browser page and is not stored on the server.

## Project structure

- `server.js` — Express server and private API request
- `public/index.html` — Bob's chat interface
- `.env.example` — safe environment-variable template
