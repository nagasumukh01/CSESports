// src/pages/Index.tsx
import { useRef } from "react";
import SportsClub from "@/components/SportsClub";

const Index = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="p-6">
      <nav className="mb-4">
        <button
          onClick={() => scrollToSection("contact")}
          className="text-blue-500 hover:underline text-lg font-medium"
        >
          Contact Us
        </button>
      </nav>
      <SportsClub />
    </div>
  );
};

export default Index;
