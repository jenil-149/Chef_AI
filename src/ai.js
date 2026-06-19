import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey:
        import.meta.env.VITE_GEMINI_API_KEY,
});

export async function getRecipe(
    ingredients,
    difficulty = "any",
    timeConstraint = "none"
) {
    const ingredientsString =
        ingredients.join(", ");

    const difficultyDescriptions = {
        any: "The difficulty can be any level (Easy, Medium, or Hard) based on what fits best. State the chosen difficulty in the overview.",
        easy: "The user has beginner/basic cooking skills. Keep techniques basic, instructions simple, and culinary language straightforward. The difficulty rating in the overview MUST be 'Easy'.",
        medium: "The user has intermediate cooking skills. Moderate techniques can be used, and the difficulty rating in the overview MUST be 'Medium'.",
        hard: "The user has advanced/professional cooking skills. Feel free to incorporate complex, high-level chef techniques. The difficulty rating in the overview MUST be 'Hard'."
    };

    const timeConstraintDescription = timeConstraint === "none"
        ? "There is no time constraint. Take as much time as necessary to create the best dish."
        : `The TOTAL time (Prep Time + Cook Time combined) MUST be strictly less than or equal to ${timeConstraint} minutes. Choose cooking methods, cuts of meat/vegetables, and prep techniques that realistically fit within this duration (e.g. quick sautéing, thin slicing, fast-cooking proteins).`;

    const response =
        await ai.models.generateContent({
            model: "gemini-2.5-flash",

            contents: `
You are a world-class, Michelin-starred culinary chef who crafts engaging, clear, and delicious recipes.

Your mission is to write a spectacular recipe centered around these core ingredients: ${ingredientsString}.

Guidelines:
1. Pantry Essentials: You may assume the user has standard pantry essentials (e.g., salt, black pepper, water, cooking oil, butter, sugar, flour, basic vinegar, or lemon juice). Do not introduce complex extra ingredients outside of these essentials and the core list.
2. Difficulty: ${difficultyDescriptions[difficulty] || difficultyDescriptions.any}
3. Time Limit: ${timeConstraintDescription}
4. Tone: Instructive, inspiring, and passionate.
5. Formatting: Return ONLY valid, raw Markdown. Do NOT wrap the entire response in markdown code blocks (e.g., do not use \`\`\`markdown ... \`\`\`). Begin directly with the recipe title.

Structure your response EXACTLY as follows:

# [Gourmet Recipe Title]
*(Provide an inspiring, creative title for the dish)*

## Overview
* Provide a brief 2-3 sentence introduction describing the flavor profile (e.g., savory, sweet, zesty), texture, and why this combination works.
* Include **Prep Time:** [X mins] | **Cook Time:** [Y mins] | **Difficulty:** [Easy/Medium/Hard] (Note: Total Prep Time + Cook Time must not exceed the specified time limit, if any. The difficulty must match the requested level).

## Ingredients
* List all core ingredients and any standard pantry essentials used in bullet points. Be specific about estimated measurements (e.g., "2 medium potatoes, diced").

## Instructions
* Provide step-by-step cooking instructions using numbered steps (1., 2., etc.).
* Break down the steps logically (e.g., prep, cooking, finishing).
* Explain why a step is done (e.g., "sear the meat to lock in the juices").

## Chef's Secrets & Tips
* Share 2-3 professional tips (e.g., ingredient substitutions, how to check for doneness, culinary techniques, or how to avoid common mistakes).

## Serving Suggestions
* Provide a short paragraph on how to present/plate the dish, best serving temperatures, and what beverages or side pairings would elevate the meal.
`,
        });

    return response.text;
}