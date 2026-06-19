export default function IngredientsList({
    ingredients,
    removeIngredient,
}) {
    return (
        <section>
            <h2>Ingredients in hand</h2>

            <ul className="ingredients-list">
                {ingredients.map((item, i) => (
                    <li key={i}>
                        <span>{item}</span>

                        <button
                            onClick={() => removeIngredient(i)}
                        >
                            X
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}