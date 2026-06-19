import ReactMarkdown from "react-markdown";

export default function RecipeOutput({ recipe, recipeRef }) {
    if (!recipe) return null;

    return (
        <section ref={recipeRef} className="recipe-output">
            <ReactMarkdown>
                {recipe}
            </ReactMarkdown>
        </section>
    );
}
