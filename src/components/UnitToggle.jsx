import React from "react";

const UnitToggle = ({ unit, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors cursor-pointer"
    >
      Switch to {unit === "celsius" ? "°F" : "°C"}
    </button>
  );
};

export default UnitToggle;
