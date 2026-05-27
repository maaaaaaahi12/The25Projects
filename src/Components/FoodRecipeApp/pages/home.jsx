// Home.jsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader } from "../../Loader";
import { toast } from "react-toastify";

export function Home({ search }) {
  const [recipes, setRecipes] = useState([]);
  const [favourites, setFavourites] = useState(() => {
    return JSON.parse(localStorage.getItem("favourites")) || [];
  });
  const [loading, setLoading] = useState(false);
  const [debounceSearch, setDebounceSearch] = useState(search);

  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceSearch(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);
  useEffect(() => {
    async function fetchRecipes() {
      setLoading(true);
      try {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${debounceSearch}`,
        );

        const data = await response.json();
        console.log(data);

        setRecipes(data.meals || []);
      } catch (error) {
        console.log(error);
        toast.error("Failed to fetch recipes");
        setLoading(false);
      } finally {
        setLoading(false);
      }
    }
    fetchRecipes();
  }, [debounceSearch]);

  function handleAddToFavourites(recipe) {
    let updatedFavourites = [...favourites];

    const index = updatedFavourites.findIndex(
      (item) => item.idMeal === recipe.idMeal,
    );

    if (index === -1) {
      updatedFavourites.push(recipe);

      toast.success("Recipe added to favourites ❤️");
    } else {
      updatedFavourites.splice(index, 1);

      toast.info("Recipe removed from favourites 💔");
    }

    setFavourites(updatedFavourites);

    localStorage.setItem("favourites", JSON.stringify(updatedFavourites));
  }

  return (
    <div
      style={{
        maxWidth: "1300px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      {recipes.length !== 0 && (
        <h1
          style={{
            fontSize: "50px",
            fontWeight: "700",
            marginBottom: "30px",
            color: "#fff",
          }}
        >
          Explore Recipes 🍲
        </h1>
      )}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "25px",
        }}
      >
        {recipes.length === 0 && !loading && (
          <h1
            style={{
              fontSize: "42px",
              fontWeight: "700",
              marginBottom: "30px",
              color: "#fff",
              marginTop: "300px",
            }}
          >
            No recipes found for "{debounceSearch}"
          </h1>
        )}
        {loading ? (
          <Loader />
        ) : (
          recipes.map((recipe) => (
            <div
              key={recipe.idMeal}
              style={{
                background: "white",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                transition: "0.3s",
                marginTop: `20px`,
              }}
            >
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                style={{
                  width: "100%",
                  height: "230px",
                  objectFit: "cover",
                  cursor: "pointer",
                }}
                onClick={() => navigate(`/about/${recipe.idMeal}`)}
              />

              <div style={{ padding: "20px" }}>
                <h2
                  style={{
                    fontSize: "22px",
                    fontWeight: "600",
                    color: "#111827",
                    marginBottom: "10px",
                  }}
                >
                  {recipe.strMeal}
                </h2>

                <p
                  style={{
                    color: "#6b7280",
                    marginBottom: "20px",
                  }}
                >
                  {recipe.strArea} Food
                </p>

                <button
                  onClick={() => handleAddToFavourites(recipe)}
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "none",
                    borderRadius: "12px",
                    background: favourites.find(
                      (item) => item.idMeal === recipe.idMeal,
                    )
                      ? "#dc2626"
                      : "#f97316",
                    color: "white",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  {favourites.find((item) => item.idMeal === recipe.idMeal)
                    ? "Remove From Favourites 💔"
                    : "Add To Favourites ❤️"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
