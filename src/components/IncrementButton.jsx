import React from "react";

// ✅ Memoized Button Component
const IncrementButton = React.memo(({ onIncrement }) => {
  console.log("🔄 Button rendered"); // for debugging

  return (
    <button
      onClick={onIncrement}
      className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
    >
      Increment
    </button>
  );
});

export default IncrementButton;
