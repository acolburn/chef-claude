import React from "react";
import ClaudeRecipe from "./ClaudeRecipe.jsx";
import IngredientsList from "./IngredientsList.jsx";
// import { getRecipeFromChefClaude } from "../netlify/functions/ai.js";

export default function Main() {
  const [ingredients, setIngredients] = React.useState([]);
  const [recipe, setRecipe] = React.useState("");

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);
  }

  async function getARecipe() {
    const res = await fetch("/.netlify/functions/ai", {
      method: "POST",
      body: JSON.stringify({ ingredients }),
    });

    const data = await res.json();
    setRecipe(data.recipe ?? "No recipe returned");
  }

  return (
    <main>
      <form action={addIngredient} className="add-ingredient-form">
        <input
          type="text"
          placeholder="e.g. oregano"
          aria-label="Add ingredient"
          name="ingredient"
        />
        <button>Add ingredient</button>
      </form>
      {ingredients.length > 0 && (
        <IngredientsList ingredients={ingredients} getARecipe={getARecipe} />
      )}
      {/* Only show the recipe component if we have a recipe to show */}
      {recipe && <ClaudeRecipe recipe={recipe} />}
    </main>
  );
}
