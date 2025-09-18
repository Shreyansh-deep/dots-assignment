import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { ImSpinner2 } from "react-icons/im";

export default function SearchBar({
  isLoading,
  onSearch,
  setFocused,
  focused,
}) {
  const [query, setQuery] = useState("");
  // const [focused, setFocused] = useState(false);

  return (
    <div
      className={`relative flex items-center bg-white rounded-full shadow-md transition-all duration-300 
        ${focused ? "w-full h-16 px-4" : "w-[500px] h-14 px-6"}`}
    >
      {/* Left: Icon or Loader */}
      <div className="mr-3 flex items-center justify-center text-gray-400">
        {isLoading ? (
          <ImSpinner2 className="animate-spin text-2xl text-gray-500" />
        ) : (
          <FiSearch className="text-2xl" />
        )}
      </div>

      {/* Input */}
      <input
        type="text"
        placeholder={focused ? "Search..." : "Searching is easier"}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          onSearch?.(e.target.value);
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => {
          if (!query) setFocused(false);
        }}
        className="flex-1 outline-none bg-transparent text-gray-700 placeholder-gray-400"
      />

      {/* Quick Access (only when not focused) */}
      {!focused && (
        <div className="absolute right-4 flex items-center gap-2 px-3 py-1 text-sm text-gray-500">
          <span className="px-2 py-1 rounded-lg border border-gray-200">S</span>
          quick access
        </div>
      )}

      {/* Clear button (only when focused) */}
      {focused && (
        <button
          onClick={() => {
            setQuery("");
            setFocused(false);
          }}
          className="ml-2 text-sm text-gray-900 font-semibold hover:text-gray-700 underline"
        >
          Clear
        </button>
      )}
    </div>
  );
}
