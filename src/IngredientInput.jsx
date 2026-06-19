export default function IngredientInput({
    inputVal,
    setInputVal,
    onSubmit,
    error,
    setError,
    ingredientsCount,
}) {
    const getGuideText = () => {
        if (ingredientsCount === 0) {
            return "Enter at least 4 ingredients one by one to generate a custom AI recipe.";
        }
        if (ingredientsCount < 4) {
            const remaining = 4 - ingredientsCount;
            return `Add ${remaining} more ingredient${remaining > 1 ? "s" : ""} to unlock the AI recipe generator!`;
        }
        return "You have enough ingredients! Generate your recipe below.";
    };

    return (
        <>
            <p className="input-guide">{getGuideText()}</p>
            
            <form onSubmit={onSubmit}>
                <input
                    type="text"
                    placeholder="Eg. potatoes"
                    value={inputVal}
                    onChange={(e) => {
                        setInputVal(e.target.value);
                        if (error) setError("");
                    }}
                />

                <button>
                    + Add Ingredients
                </button>
            </form>

            {error && <span className="error-message">{error}</span>}
        </>
    );
}
