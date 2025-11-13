import React, { useState } from "react";
import ReactMarkdown from "react-markdown";

// API base: hardcoded to deployed URL
const API_BASE = 'https://nutrieatcoach-backend-deployment-latest.onrender.com';

function RecipeComponent() {
    const [ingredients, setIngredients] = useState('');
    const [cuisine, setcuisine] = useState('');
    const [dietaryRestrictions, setdietaryRestrictions] = useState('');
    const [goal, setGoal] = useState('');
    const [recipe, setRecipe] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    const createRecipe = async (e) => {
        e?.preventDefault();
        setLoading(true);
        setError('');
        try {
            const params = new URLSearchParams({ ingredients, cuisine, dietaryRestrictions, goal });
            const response = await fetch(`${API_BASE}/recipe-creator?${params.toString()}`);
            if (!response.ok) throw new Error(`Recipe request failed: ${response.status}`);
            const data = await response.text();
            setRecipe(data);
        } catch (err) {
            console.error("Error: ", err);
            setError(err.message || 'Failed to create recipe.');
        } finally {
            setLoading(false);
        }
    };

    return(
        <div className="tab-content">
            <h2 className="heading">Plan my Fit Meal</h2>
            <form onSubmit={createRecipe} className="stacked-form">
                <input
                    type="text"
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    placeholder="List your Ingredients (comma-separated)"
                />

                <input
                    type="text"
                    value={cuisine}
                    onChange={(e) => setcuisine(e.target.value)}
                    placeholder="Preferred Cuisine (e.g., Indian, Italian)"
                />

                <input
                    type="text"
                    value={dietaryRestrictions}
                    onChange={(e) => setdietaryRestrictions(e.target.value)}
                    placeholder="Your Diet type or Restrictions"
                />

                <input
                    type="text"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="What’s your Fitness goal?"
                />

                <button type="submit" disabled={loading}>{loading ? 'Generating…' : 'Whip It Up 🥣'}</button>
            </form>

            {error && <p className="error">{error}</p>}
            <div className="output">
                <ReactMarkdown>{recipe}</ReactMarkdown>
            </div>
        </div>
    );
}

export default RecipeComponent;