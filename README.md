# 🧑‍🍳 Chef AI

An AI-powered recipe generator built with React. Enter the ingredients you have on hand and let **Gemini 2.5 Flash** craft a gourmet recipe tailored to your skill level and time constraints.

---

## ✨ Features

- **AI Recipe Generation** — Powered by Google's Gemini 2.5 Flash model via `@google/genai`
- **Ingredient Management** — Add / remove ingredients with duplicate detection
- **Difficulty Selector** — Choose from Easy, Medium, Hard, or let AI decide
- **Time Constraints** — Set a time limit (15 / 30 / 45 / 60 mins) or no limit
- **Markdown Rendering** — Recipes rendered as rich, formatted Markdown
- **Confirmation Modal** — Warns before clearing an existing recipe when adding new ingredients
- **Smooth Auto-Scroll** — Automatically scrolls to the generated recipe
- **Responsive UI** — Works across desktop and mobile screens

---

## 🎬 Demo

 Save your screen recording inside the **`demo/`** folder.

### Screen Recording

![Demo](./demo/Chef_AI_demo.mp4)

---

## 🛠️ Tech Stack

| Layer     | Technology                   |
| --------- | ---------------------------- |
| Framework | React 19                     |
| Bundler   | Vite 8                       |
| AI        | Google Gemini 2.5 Flash      |
| Rendering | react-markdown               |
| Language  | JavaScript (ES Modules)      |

---

## 📁 Project Structure

```
Chef_AI/
├── public/
│   ├── ai_chef.png          # App icon / favicon
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/              # Static assets (logo)
│   ├── ai.js                # Gemini API integration & prompt
│   ├── App.jsx              # Root component
│   ├── Header.jsx           # Logo + title
│   ├── IngredientInput.jsx  # Input form with guide text
│   ├── IngredientsList.jsx  # Displays added ingredients
│   ├── RecipeCTA.jsx        # Difficulty/time selectors + generate button
│   ├── RecipeGenerator.jsx  # Main state manager / orchestrator
│   ├── RecipeOutput.jsx     # Markdown recipe display
│   ├── ConfirmModal.jsx     # Clear-recipe confirmation dialog
│   ├── main.jsx             # Entry point
│   └── style.css            # All styles
├── index.html
├── vite.config.js
├── package.json
└── .env                     # VITE_GEMINI_API_KEY
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- A **Google Gemini API key** — [get one here](https://aistudio.google.com/app/apikey)

### Installation

```bash
# Clone the repo
git clone https://github.com/your-username/Chef_AI.git
cd Chef_AI

# Install dependencies
npm install
```

### Environment Setup

Create a `.env` file in the project root:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📖 Usage

1. **Add ingredients** — Type an ingredient and click **+ Add Ingredients** (min 4 required)
2. **Set preferences** — Choose difficulty level and optional time limit
3. **Generate** — Hit **Get Recipe** and wait for the AI to craft your recipe
4. **Read & cook** — Follow the formatted recipe with overview, ingredients, steps, tips, and serving suggestions

---

## ⚙️ Configuration

| Env Variable         | Description              | Required |
| -------------------- | ------------------------ | -------- |
| `VITE_GEMINI_API_KEY`| Google Gemini API key    | ✅       |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
