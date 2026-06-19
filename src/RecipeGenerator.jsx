import { useState, useEffect, useRef } from "react";

import IngredientsList from "./IngredientsList";
import RecipeCTA from "./RecipeCTA";
import ConfirmModal from "./ConfirmModal";
import IngredientInput from "./IngredientInput";
import RecipeOutput from "./RecipeOutput";

import { getRecipe } from "./ai";

export default function RecipeGenerator() {
    const [inputVal, setInputVal] =
        useState("");

    const [ingredients, setIngredients] =
        useState([]);

    const [recipe, setRecipe] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const [showConfirmModal, setShowConfirmModal] =
        useState(false);

    const [pendingIngredient, setPendingIngredient] =
        useState("");

    const [error, setError] =
        useState("");

    const [difficulty, setDifficulty] =
        useState("any");

    const [timeConstraint, setTimeConstraint] =
        useState("none");

    const recipeRef = useRef(null);

    useEffect(() => {
        if (recipe) {
            recipeRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    }, [recipe]);

    function addIngredient(e) {
        e.preventDefault();

        const trimmed =
            inputVal.trim();

        if (!trimmed) return;

        const isDuplicate = ingredients.some(
            (item) => item.toLowerCase() === trimmed.toLowerCase()
        );

        if (isDuplicate) {
            setError(`"${trimmed}" is already in your list!`);
            return;
        }

        if (recipe) {
            setPendingIngredient(trimmed);
            setShowConfirmModal(true);
        } else {
            setIngredients((prev) => [
                ...prev,
                trimmed,
            ]);
            setInputVal("");
        }
    }

    function confirmClearAndAdd() {
        setIngredients([pendingIngredient]);
        setRecipe("");
        setPendingIngredient("");
        setShowConfirmModal(false);
        setInputVal("");
    }

    function cancelClearAndAdd() {
        setPendingIngredient("");
        setShowConfirmModal(false);
    }

    function removeIngredient(index) {
        setIngredients((prev) =>
            prev.filter(
                (_, i) => i !== index
            )
        );
        if (error) setError("");
    }

    async function generateRecipe() {
        try {
            setLoading(true);

            const recipeText =
                await getRecipe(
                    ingredients,
                    difficulty,
                    timeConstraint
                );

            setRecipe(recipeText);
        } catch (err) {
            console.error(err);

            setRecipe(
                "Failed to generate recipe."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main>

            <IngredientInput
                inputVal={inputVal}
                setInputVal={setInputVal}
                onSubmit={addIngredient}
                error={error}
                setError={setError}
                ingredientsCount={ingredients.length}
            />

            {ingredients.length > 0 && (
                <IngredientsList
                    ingredients={ingredients}
                    removeIngredient={
                        removeIngredient
                    }
                />
            )}

            {ingredients.length > 3 && (
                <RecipeCTA
                    generateRecipe={
                        generateRecipe
                    }
                    loading={loading}
                    difficulty={difficulty}
                    setDifficulty={setDifficulty}
                    timeConstraint={timeConstraint}
                    setTimeConstraint={setTimeConstraint}
                />
            )}

            <RecipeOutput recipe={recipe} recipeRef={recipeRef} />

            <ConfirmModal
                isOpen={showConfirmModal}
                pendingIngredient={pendingIngredient}
                onConfirm={confirmClearAndAdd}
                onCancel={cancelClearAndAdd}
            />

        </main>
    );
}