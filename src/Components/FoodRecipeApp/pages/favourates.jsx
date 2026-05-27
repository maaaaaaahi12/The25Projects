// Favourites.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Trash2 } from "lucide-react";
import { toast } from "react-toastify";

export function Favourites() {
  const [favourites, setFavourites] = useState(() => {
    return JSON.parse(localStorage.getItem("favourites")) || [];
  });

  const navigate = useNavigate();

  function handleRemoveFavourite(id) {
    const updatedFavourites = favourites.filter((item) => item.idMeal !== id);

    setFavourites(updatedFavourites);

    localStorage.setItem("favourites", JSON.stringify(updatedFavourites));
    toast.success("Recipe removed from favourites");
  }

  if (favourites.length === 0) {
    return (
      <div
        style={{
          minHeight: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <Heart size={70} color="#f97316" />
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "14px 22px",
            border: "none",
            background: "#f97316",
            color: "white",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "600",
          }}
        >
          Go Back Home
        </button>

        <h1
          style={{
            fontSize: "42px",
            color: "#ffffff",
          }}
        >
          No Favourite Recipes
        </h1>

        <p
          style={{
            color: "#6b7280",
            fontSize: "18px",
          }}
        >
          Add your favourite recipes to see them here ❤️
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "30px",
      }}
    >
      {/* Heading */}
      <div
        style={{
          marginBottom: "35px",
        }}
      >
        <h1
          style={{
            fontSize: "52px",
            fontWeight: "800",
            color: "#111827",
            marginBottom: "10px",
          }}
        >
          Favourite Recipes ❤️
        </h1>

        <p
          style={{
            color: "#6b7280",
            fontSize: "18px",
          }}
        >
          Your saved delicious recipes collection
        </p>
      </div>

      {/* Recipes Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap: "30px",
        }}
      >
        {favourites.map((recipe) => (
          <div
            key={recipe.idMeal}
            style={{
              background: "white",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
              transition: "0.3s",
            }}
          >
            {/* Image */}
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              onClick={() => navigate(`/about/${recipe.idMeal}`)}
              style={{
                width: "100%",
                height: "240px",
                objectFit: "cover",
                cursor: "pointer",
              }}
            />

            {/* Content */}
            <div
              style={{
                padding: "22px",
              }}
            >
              <h2
                style={{
                  fontSize: "28px",
                  color: "#111827",
                  marginBottom: "14px",
                  fontWeight: "700",
                }}
              >
                {recipe.strMeal}
              </h2>

              {/* Tags */}
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                  marginBottom: "20px",
                }}
              >
                <span
                  style={{
                    background: "#fff7ed",
                    color: "#ea580c",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  {recipe.strCategory}
                </span>

                <span
                  style={{
                    background: "#eff6ff",
                    color: "#2563eb",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  {recipe.strArea}
                </span>
              </div>

              {/* Description */}
              <p
                style={{
                  color: "#6b7280",
                  lineHeight: "1.8",
                  marginBottom: "24px",
                  fontSize: "15px",
                }}
              >
                {recipe.strInstructions.slice(0, 120)}...
              </p>

              {/* Buttons */}
              <div
                style={{
                  display: "flex",
                  gap: "14px",
                }}
              >
                <button
                  onClick={() => navigate(`/about/${recipe.idMeal}`)}
                  style={{
                    flex: "1",
                    border: "none",
                    background: "#f97316",
                    color: "white",
                    padding: "14px",
                    borderRadius: "14px",
                    cursor: "pointer",
                    fontSize: "15px",
                    fontWeight: "600",
                  }}
                >
                  View Recipe
                </button>

                <button
                  onClick={() => handleRemoveFavourite(recipe.idMeal)}
                  style={{
                    width: "55px",
                    border: "none",
                    background: "#fee2e2",
                    color: "#dc2626",
                    borderRadius: "14px",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
