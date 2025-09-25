import { useState, useCallback } from "react";
import IncrementButton from "./components/IncrementButton";

export default function App() {
  const [count, setCount] = useState(0);

  // ✅ useCallback: ensures onIncrement reference stays stable across renders
  const handleIncrement = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 gap-6">
      <h1 className="text-3xl font-bold">Counter: {count}</h1>

      <IncrementButton onIncrement={handleIncrement} />

      <p className="text-gray-500 text-sm">
        (Open console to see when button re-renders)
      </p>
    </div>
  );
}
