import { FiSettings } from "react-icons/fi";

function Tabs({ tabs, active, onChange, onSettingsClick, options }) {
  const visibleTabs = [
    { key: "all", label: "All", count: 9 },
    ...options
      .filter((o) => o.enabled)
      .map((o) => ({
        key: o.key,
        label: o.label,
        count: o.count || 0,
        icon: o.icon,
      })),
  ];

  return (
    <div className="flex items-center justify-between mt-4">
      <div className="flex items-center gap-2 border-b border-gray-200">
        {visibleTabs.map((t) => (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={`relative pb-3 px-3 -mb-1 flex items-center gap-2 text-sm ${
              active === t.key ? "text-gray-900 font-semibold" : "text-gray-500"
            }`}
          >
            <span className="text-[14px] text-gray-400">{t.icon}</span>
            <span className="font-semibold text-[12px] tracking-wide">
              {t.label}
            </span>
            <span className="inline-flex items-center justify-center text-xs bg-gray-100 px-2 py-0.5 rounded-md font-semibold text-gray-400">
              {t.count}
            </span>
            {active === t.key ? (
              <div className="absolute left-0 right-0 -bottom-0 h-0.5 bg-black rounded" />
            ) : null}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onSettingsClick}
          className="p-2 hover:bg-gray-50 rounded-lg"
        >
          <FiSettings className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </div>
  );
}

export default Tabs;
