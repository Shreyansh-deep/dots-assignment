import { useState } from "react";
import DropdownMenu from "./components/DropdownMenu.jsx";
import ResultItem from "./components/ResultItem.jsx";
import SearchBar from "./components/SearchBar.jsx";
import Tabs from "./components/Tabs.jsx";
import { FiFileText, FiFolder, FiPlay, FiUsers } from "react-icons/fi";
import { useMemo } from "react";
import { FaPaperclip } from "react-icons/fa";
import { IoChatbubbleOutline } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";

function App() {
  const [query, setQuery] = useState();
  const [activeTab, setActiveTab] = useState("all");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [focused, setFocused] = useState(false);

  const tabs = [
    { key: "all", label: "All", count: 9 },
    { key: "files", label: "Files", count: 6 },
    { key: "people", label: "People", count: 3 },
  ];

  const [options, setOptions] = useState([
    {
      key: "files",
      label: "Files",
      icon: <FaPaperclip />,
      enabled: true,
      radio: false,
    },
    {
      key: "people",
      label: "People",
      icon: <FiUsers />,
      enabled: true,
      radio: false,
    },
    {
      key: "chats",
      label: "Chats",
      icon: <IoChatbubbleOutline />,
      enabled: false,
      radio: false,
    },
    {
      key: "lists",
      label: "Lists",
      icon: <RxHamburgerMenu />,
      enabled: false,
      radio: false,
    },
  ]);

  const data = useMemo(() => {
    return [
      {
        id: 1,
        type: "person",
        name: "Caroline Dribsson",
        avatar: null,
        online: false,
        status: "Unactivated",
        meta: "",
      },
      {
        id: 2,
        type: "person",
        name: "Adam Cabribean",
        avatar: null,
        online: true,
        status: "Active 1w ago",
        meta: "",
      },
      {
        id: 3,
        type: "file",
        name: "final_dribbble_presentation.jpg",
        kind: "file",
        badge: "",
        meta: "in Presentations • Edited 1w ago",
      },
      {
        id: 4,
        type: "person",
        name: "Margareth Cendribgssen",
        avatar: null,
        online: true,
        status: "Active 1w ago",
        meta: "",
      },
      {
        id: 5,
        type: "file",
        name: "dribbble_animation.avi",
        kind: "video",
        badge: "",
        meta: "in Videos • Added 1y ago",
      },
      {
        id: 6,
        type: "file",
        name: "Dribbble Folder",
        kind: "folder",
        badge: "12 Files",
        meta: "in Projects • Edited 2m ago",
      },
    ];
  }, []);

  const toggleOption = (key) => {
    setOptions((prev) =>
      prev.map((o) => (o.key === key ? { ...o, enabled: !o.enabled } : o))
    );
  };
  const selectOption = (key) => {
    setOptions((prev) => prev.map((o) => ({ ...o, enabled: o.key === key })));
  };

  const filtered = data.filter((d) => {
    if (!query) return true;
    return (
      d.name?.toLowerCase().includes(query.toLowerCase()) ||
      d.name?.toLowerCase().includes(query.toLowerCase())
    );
  });

  return (
    // <div className="flex items-center justify-center bg-bgGray h-screen w-full">
    //   <div className="w-[500px] h-[500px] bg-white border-gray-200 shadow-xl shadow-gray-200 rounded-2xl"></div>
    // </div>
    <div className="min-h-screen flex items-center justify-center bg-gray-500 p-6">
      <div className="w-[600px] bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="p-5">
          {/* Search bar + Clear */}
          <div className="relative">
            <SearchBar
              value={query}
              onChange={setQuery}
              onClear={() => setQuery("")}
              setFocused={setFocused}
              focused={focused}
            />
          </div>

          {/* Tabs + settings (gear) */}
          {focused && <div className="relative">
            <Tabs
              tabs={[]}
              active={activeTab}
              onChange={setActiveTab}
              onSettingsClick={() => setDropdownOpen((s) => !s)}
              options={options}
            />

            {/* Dropdown anchored to the gear button */}
            <div className="relative">
              <div className="absolute right-0 top-0">
                <DropdownMenu
                  open={dropdownOpen}
                  options={options}
                  onToggle={toggleOption}
                />
              </div>
            </div>
          </div>}

          {/* Results list */}
          {focused && <div className="mt-4 divide-y divide-gray-100">
            {filtered.map((item) => (
              <ResultItem key={item.id} item={item} query={query} />
            ))}
          </div>}
        </div>
      </div>
    </div>
  );
}

export default App;
