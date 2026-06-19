# Chef AI

A React-based recipe generator that takes a list of ingredients and uses **Google Gemini 2.5 Flash** to generate a complete, formatted recipe — tailored by difficulty and time constraints.

Built as a learning project to practice core React patterns and working with AI APIs in a frontend application.

---

## Screenshots

![Adding ingredients](./demo/1.png)

![Setting preferences](./demo/2.png)

![Generated recipe](./demo/3.png)

---

## What It Does

- Enter ingredients one by one (minimum 4 required)
- Pick a difficulty level (Easy / Medium / Hard / Any) and an optional time limit
- Hit **Get Recipe** — the AI generates a full recipe with overview, ingredients, steps, chef tips, and serving suggestions
- Output is rendered as formatted Markdown

---

## Tech Stack

| Technology              | Purpose                    |
| ----------------------- | -------------------------- |
| React 19                | UI framework               |
| Vite 8                  | Build tool and dev server  |
| Google Gemini 2.5 Flash | Recipe generation (AI)     |
| react-markdown          | Rendering Markdown output  |

---

## Concepts Practiced

- **useState & useEffect** — managing form input, ingredient list, recipe output, loading/error states, and auto-scrolling on recipe generation
- **useRef** — targeting the recipe output section for `scrollIntoView`
- **Component composition** — split into focused components: `Header`, `IngredientInput`, `IngredientsList`, `RecipeCTA`, `RecipeOutput`, `ConfirmModal`
- **Lifting state up** — `RecipeGenerator` holds all shared state and passes data + handlers down via props
- **Controlled components** — input fields and select dropdowns driven by state
- **Conditional rendering** — ingredient list, recipe CTA, modal, and error messages shown based on state
- **Async API calls** — calling the Gemini API with `async/await`, handling loading and error states
- **Prompt engineering** — crafting a detailed system prompt to control AI output format and constraints
- **Environment variables** — using `VITE_` prefixed env vars for client-side API key access

---

## Project Structure

```
src/
├── ai.js                # Gemini API call + prompt
├── App.jsx              # Root component
├── Header.jsx           # Logo and title
├── IngredientInput.jsx  # Input form with dynamic guide text
├── IngredientsList.jsx  # Renders added ingredients with remove
├── RecipeCTA.jsx        # Difficulty/time selectors + generate button
├── RecipeGenerator.jsx  # Main orchestrator, holds all state
├── RecipeOutput.jsx     # Renders recipe as Markdown
├── ConfirmModal.jsx     # Confirmation dialog for clearing recipe
├── main.jsx             # Entry point
└── style.css            # Styles
```

---

## Getting Started

**Prerequisites:** Node.js ≥ 18, a [Gemini API key](https://aistudio.google.com/app/apikey)

```bash
git clone https://github.com/your-username/Chef_AI.git
cd Chef_AI
npm install
```

Create a `.env` file:

```env
VITE_GEMINI_API_KEY=your_api_key_here
```

Run the dev server:

```bash
npm run dev
```

---

## License

MIT
