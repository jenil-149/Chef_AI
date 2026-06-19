export default function RecipeCTA({
    generateRecipe,
    loading,
    difficulty,
    setDifficulty,
    timeConstraint,
    setTimeConstraint,
}) {
    return (
        <div className="get-recipe-container">

            <div className="recipe-text">
                <h3>Ready for a recipe?</h3>

                <p>
                    Generate a recipe from your ingredients.
                </p>

                <div className="recipe-options">
                    <div className="option-group">
                        <label htmlFor="difficulty-select">Difficulty</label>
                        <div className="select-wrapper">
                            <select
                                id="difficulty-select"
                                value={difficulty}
                                onChange={(e) =>
                                    setDifficulty(e.target.value)
                                }
                            >
                                <option value="any">Any Difficulty</option>
                                <option value="easy">Easy</option>
                                <option value="medium">Medium</option>
                                <option value="hard">Hard</option>
                            </select>
                        </div>
                    </div>

                    <div className="option-group">
                        <label htmlFor="time-select">Time Limit</label>
                        <div className="select-wrapper">
                            <select
                                id="time-select"
                                value={timeConstraint}
                                onChange={(e) =>
                                    setTimeConstraint(e.target.value)
                                }
                            >
                                <option value="none">No Limit</option>
                                <option value="15">15 Mins</option>
                                <option value="30">30 Mins</option>
                                <option value="45">45 Mins</option>
                                <option value="60">60 Mins</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <button
                onClick={generateRecipe}
                disabled={loading}
            >
                {loading
                    ? "Generating..."
                    : "Get Recipe"}
            </button>

        </div>
    );
}