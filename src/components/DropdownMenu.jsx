function DropdownMenu({ open, options, onToggle, onSelect }) {
  if (!open) return null;
  return (
    <div className="absolute right-0 mt-2 w-52 bg-white rounded-lg shadow-lg border border-gray-200 shadow-gray-200">
      <div className="p-2">
        {options.map((opt) => (
          <label
            key={opt.key}
            className="flex items-center justify-between gap-3 py-1"
          >
            <div className="flex items-center gap-1">
              <span className="w-8 h-8 flex items-center justify-center rounded text-gray-400 text-sm">
                {opt.icon}
              </span>
              <div className={`text-sm ${opt.enabled ? "text-black" : "text-gray-400"} font-semibold`}>{opt.label}</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onToggle(opt.key)}
                className={`w-8 h-5 rounded-full p-0.5 flex items-center ${
                  opt.enabled
                    ? "bg-black justify-end"
                    : "bg-gray-200 justify-start shadow-inner shadow-gray-200"
                }`}
              >
                <div className="bg-white w-4 h-4 rounded-full" />
              </button>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}

export default DropdownMenu;
