import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CulinaryExplorer from "./components/CulinaryExplorer";
import FlavorQuiz from "./components/FlavorQuiz";
import CookingClass from "./components/CookingClass";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import RecipeModal from "./components/RecipeModal";

export default function App() {
  const [selectedDish, setSelectedDish] = useState(null);

  const handleOpenRecipe = (dish) => {
    setSelectedDish(dish);
    // Disable body scroll when modal is open
    document.body.style.overflow = "hidden";
  };

  const handleCloseRecipe = () => {
    setSelectedDish(null);
    // Enable body scroll when modal is closed
    document.body.style.overflow = "unset";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-amber-500 selection:text-slate-950 scroll-smooth">
      {/* Sticky Top Glassmorphic Navigation Bar */}
      <Navbar />

      {/* Main Content Layout */}
      <main>
        {/* Dynamic & Beautiful Hero Showcase */}
        <Hero />

        {/* Interactive Culinary Database Explorer with filters */}
        <CulinaryExplorer onOpenRecipe={handleOpenRecipe} />

        {/* Gamified AI-like Culinary Matcher Kuis */}
        <FlavorQuiz onOpenRecipe={handleOpenRecipe} />

        {/* Interactive Virtual Cooking Classes Scheduler and Enrollment Form */}
        <CookingClass />

        {/* Dynamic Visitor Review and Star Feedback Board */}
        <Reviews />
      </main>

      {/* Footer & Newsletter Subscriptions */}
      <Footer />

      {/* Detail Recipe Modal Popup */}
      {selectedDish && (
        <RecipeModal dish={selectedDish} onClose={handleCloseRecipe} />
      )}
    </div>
  );
}