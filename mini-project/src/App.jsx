
import { useState } from "react";
import recipes from "./recipes.json";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const categories = [
    "All",
    ...new Set(recipes.map((recipe) => recipe.category))
  ];

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || recipe.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <header className="header">
        <nav className="navbar">
          <h2>🍳 Recipe Finder</h2>
          <span>Discover your next favorite meal</span>
        </nav>

        <div className="hero">
          <h1>Find Your Perfect Recipe</h1>
          <p>Simple ingredients. Delicious meals. Happy cooking!</p>

          <div className="search-box">
            <input
              type="text"
              placeholder="Search recipes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="container">
        <h2>Explore Recipes</h2>
        <p className="subtitle">
          Find something delicious to cook today.
        </p>

        <div className="recipe-grid">
          {filteredRecipes.length > 0 ? (
            filteredRecipes.map((recipe) => (
              <div className="recipe-card" key={recipe.id}>
                <img src={recipe.image} alt={recipe.name} />

                <div className="recipe-info">
                  <span className="category">{recipe.category}</span>

                  <h3>{recipe.name}</h3>

                  <p>{recipe.description}</p>

                  <div className="recipe-bottom">
                    <span>⏱ {recipe.time}</span>

                    <button
                      onClick={() => setSelectedRecipe(recipe)}
                    >
                      View Recipe
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">
              No recipes found. Try another search!
            </p>
          )}
        </div>
      </main>

      {selectedRecipe && (
        <div className="modal-overlay">
          <div className="modal">
            <button
              className="close-btn"
              onClick={() => setSelectedRecipe(null)}
            >
              ✕
            </button>

            <img
              src={selectedRecipe.image}
              alt={selectedRecipe.name}
            />

            <h2>{selectedRecipe.name}</h2>
            <p>⏱ Cooking Time: {selectedRecipe.time}</p>

            <h3>Ingredients</h3>
            <ul>
              {selectedRecipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>

            <h3>Instructions</h3>
            <p>{selectedRecipe.instructions}</p>
          </div>
        </div>
      )}

      <footer>
        <p>© 2026 Recipe Finder | Built with React</p>
      </footer>
    </div>
  );
}

export default App;
