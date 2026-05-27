// About.jsx

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Heart, ArrowLeft, Globe, UtensilsCrossed, Tag } from "lucide-react";
import { toast } from "react-toastify";
import { Loader } from "../../Loader";

export function About() {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  console.log(recipe);

  const navigate = useNavigate();

  const { id } = useParams();

  // Fetch Recipe Details

  useEffect(() => {
    async function fetchRecipeDetails() {
      setLoading(true);

      try {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
        );

        const data = await response.json();

        setRecipe(data.meals[0]);
      } catch (error) {
        console.log(error);

        toast.error("Failed to fetch recipe");
      } finally {
        setLoading(false);
      }
    }
    fetchRecipeDetails();
  }, [id]);

  // Add To Favourites
  function handleAddToFavourites() {
    const existing = JSON.parse(localStorage.getItem("favourites")) || [];

    const alreadyExists = existing.find(
      (item) => item.idMeal === recipe.idMeal,
    );

    if (alreadyExists) {
      toast.info("Recipe already in favourites ❤️");

      return;
    }

    existing.push(recipe);

    localStorage.setItem("favourites", JSON.stringify(existing));

    toast.success("Recipe added to favourites ❤️");
  }

  // Loader
  if (loading) {
    return <Loader text={recipe?.strMeal} />;
  }

  // No Recipe
  if (!recipe) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          color: "#ffffff",
        }}
      >
        <h1
          style={{
            fontSize: "40px",
            marginBottom: "20px",
          }}
        >
          No Recipe Found 😔
        </h1>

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
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          border: "none",
          background: "white",
          padding: "12px 18px",
          borderRadius: "14px",
          cursor: "pointer",
          marginBottom: "25px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          fontWeight: "600",
          color: "#374151",
        }}
      >
        <ArrowLeft size={18} />
        Back
      </button>

      {/* Main Card */}
      <div
        style={{
          width: "100%",
          background: "white",
          borderRadius: "30px",
          overflow: "hidden",
          boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
        }}
      >
        {/* Top Section */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          {/* Left Image */}
          <div
            style={{
              flex: "1",
              minWidth: "320px",
            }}
          >
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              style={{
                width: "100%",
                height: "100%",
                minHeight: "450px",
                objectFit: "cover",
              }}
            />
          </div>

          {/* Right Content */}
          <div
            style={{
              flex: "1",
              minWidth: "320px",
              padding: "40px",
            }}
          >
            {/* Title */}
            <h1
              style={{
                fontSize: "52px",
                color: "#111827",
                fontWeight: "800",
                marginBottom: "20px",
              }}
            >
              {recipe.strMeal}
            </h1>

            {/* Tags */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "14px",
                marginBottom: "25px",
              }}
            >
              <div
                style={{
                  background: "#fff7ed",
                  color: "#ea580c",
                  padding: "12px 18px",
                  borderRadius: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontWeight: "600",
                }}
              >
                <UtensilsCrossed size={18} />
                {recipe.strCategory}
              </div>

              <div
                style={{
                  background: "#eff6ff",
                  color: "#2563eb",
                  padding: "12px 18px",
                  borderRadius: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontWeight: "600",
                }}
              >
                <Globe size={18} />
                {recipe.strArea}
              </div>

              <div
                style={{
                  background: "#fef3c7",
                  color: "#b45309",
                  padding: "12px 18px",
                  borderRadius: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontWeight: "600",
                }}
              >
                <Tag size={18} />
                {recipe.strTags || "No Tags"}
              </div>
            </div>

            {/* Description */}
            <p
              style={{
                color: "#4b5563",
                lineHeight: "2",
                fontSize: "17px",
                marginBottom: "30px",
              }}
            >
              {recipe.strInstructions.slice(0, 700)}...
            </p>

            {/* Extra Info */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "18px",
                marginBottom: "30px",
              }}
            >
              <div
                style={{
                  background: "#f9fafb",
                  padding: "20px",
                  borderRadius: "18px",
                  minWidth: "180px",
                }}
              >
                <p
                  style={{
                    color: "#6b7280",
                    marginBottom: "8px",
                  }}
                >
                  Recipe ID
                </p>

                <h3
                  style={{
                    color: "#111827",
                    fontSize: "24px",
                  }}
                >
                  {recipe.idMeal}
                </h3>
              </div>

              <div
                style={{
                  background: "#f9fafb",
                  padding: "20px",
                  borderRadius: "18px",
                  minWidth: "180px",
                }}
              >
                <p
                  style={{
                    color: "#6b7280",
                    marginBottom: "8px",
                  }}
                >
                  Source
                </p>

                <h3
                  style={{
                    color: "#111827",
                    fontSize: "18px",
                  }}
                >
                  TheMealDB API
                </h3>
              </div>
            </div>

            {/* Favourite Button */}
            <button
              onClick={handleAddToFavourites}
              style={{
                border: "none",
                background: "#f97316",
                color: "white",
                padding: "16px 26px",
                borderRadius: "16px",
                cursor: "pointer",
                fontSize: "17px",
                fontWeight: "600",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                boxShadow: "0 6px 20px rgba(249,115,22,0.3)",
              }}
            >
              <Heart size={20} />
              Add To Favourites
            </button>
          </div>
        </div>

        {/* Instructions */}
        <div
          style={{
            padding: "40px",
            borderTop: "1px solid #e5e7eb",
          }}
        >
          <h2
            style={{
              fontSize: "36px",
              marginBottom: "25px",
              color: "#111827",
              fontWeight: "700",
            }}
          >
            Full Cooking Instructions 👨‍🍳
          </h2>

          <p
            style={{
              lineHeight: "2.2",
              color: "#4b5563",
              fontSize: "18px",
            }}
          >
            {recipe.strInstructions}
          </p>
        </div>

        {/* Video */}
        {recipe.strYoutube && (
          <div
            style={{
              padding: "0 40px 40px",
            }}
          >
            <h2
              style={{
                fontSize: "36px",
                marginBottom: "25px",
                color: "#111827",
                fontWeight: "700",
              }}
            >
              Watch Recipe Video 🎥
            </h2>

            <iframe
              width="100%"
              height="600"
              src={`https://www.youtube.com/embed/${
                recipe.strYoutube.split("v=")[1]
              }`}
              title="Recipe Video"
              style={{
                border: "none",
                borderRadius: "24px",
              }}
              allowFullScreen
            ></iframe>
          </div>
        )}
      </div>
    </div>
  );
}
