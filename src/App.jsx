import "./App.css";
// import { ScrollToptoBottomTask } from "./Components/ScrollToptoBottom";
// import { SearchAutoCompleteWithApi } from "./Components/SearchAutoCompleteWithApi";
// import { TestHook } from "./Components/UseFetchHook/test";
// import { TestOutsideClick } from "./Components/useOutSideClickHook/test";
// import { TestWindowResize } from "./Components/useWindowResize/test";
// import { WeatherApp } from "./Components/WeatherApp";
// import { GitHubProfileFinder } from "./Components/GitHubProfileFinder";
// import { Practise } from "./Components/Practise";

import { Route, Routes } from "react-router-dom";
import { Home } from "./Components/FoodRecipeApp/pages/home";
import { About } from "./Components/FoodRecipeApp/pages/about";
import { Favourites } from "./Components/FoodRecipeApp/pages/favourates";
import { Navbar } from "./Components/Navbar";
import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [search, setSearch] = useState("");
  return (
    <div className="min-h-screen p-6 bg-white text-gray-600 text-lg">
      {/* Project 11 - GitHub Profile Finder */}
      {/* <GitHubProfileFinder /> */}

      {/* project 12 - Search Auto Complete With API */}
      {/* <SearchAutoCompleteWithApi /> */}

      {/* project 13 - useFetch custom hook */}
      {/* <TestHook /> */}

      {/* project 14 - useOutsideClick custom hook */}
      {/* <TestOutsideClick /> */}

      {/* project 15 - useWindowResize custom hook */}
      {/* <TestWindowResize /> */}

      {/* project 16 - scroll to top to bottm */}
      {/* <ScrollToptoBottomTask /> */}

      {/* project 17 - Weather App */}
      {/* <WeatherApp /> */}

      {/* project 18 - Food Recipe App */}
      <ToastContainer position="top-right" autoClose={2000} />
      <Navbar search={search} setSearch={setSearch} />
      <Routes>
        <Route path="/" element={<Home search={search} />} />
        <Route path="/about/:id" element={<About />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </div>
  );
}

export default App;
