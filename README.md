# AI Prompt-to-Storyboard Generator

A beginner-friendly open-source starter project that turns one video idea into a mock AI-ready storyboard package.

## What it generates

From one idea, the app outputs:
- A multi-scene storyboard
- Image generation prompts
- Video animation prompts
- Character consistency notes
- Camera directions
- Lighting suggestions
- Dialogue prompts
- Sound design prompts

## Project structure

- `index.html` – simple web UI and output container
- `styles.css` – clean starter styling
- `app.js` – mock generation logic and DOM rendering

## Quick start

1. Clone this repository.
2. Open `index.html` directly in your browser.
   - Optional: run a local server from the project root:
     - `python3 -m http.server 8000`
     - Open `http://localhost:8000`
3. Enter a video idea and click **Generate Storyboard**.

## Expanding with real AI APIs later

To integrate real AI services, replace the mock logic inside `generateStoryboard` and `buildScene` in `app.js` with API calls and map responses into the same output format.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
