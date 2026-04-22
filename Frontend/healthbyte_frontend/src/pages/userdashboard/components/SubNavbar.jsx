import React, { useState } from "react";

const NAV_ITEMS = [
  { id: "inventory",   label: "My Inventory",          },
  { id: "news",        label: "Health News",             },
  { id: "recipe",      label: "Recipe Recommendation",   },
  { id: "comparison",  label: "Product Nutrition  Data",     },
  { id: "prodduct_recommendation",  label: "Product Recommendation",     },
];

const SubNavbar = ({ activeTab, onTabChange }) => {
  const [active, setActive] = useState(activeTab || "inventory");

  const handleClick = (id) => {
    setActive(id);
    if (onTabChange) onTabChange(id);
  };

  return (
    <nav className="bg-white border-b-2 border-green-100 shadow-sm px-6">
      <ul className="flex gap-1 m-0 p-0 list-none overflow-x-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id} className="relative shrink-0">
              <button
                onClick={() => handleClick(item.id)}
                className={`flex items-center gap-2 px-5 py-4 text-sm font-semibold transition-colors relative
                  ${isActive
                    ? "text-green-700"
                    : "text-gray-500 hover:text-green-700 hover:bg-green-50"
                  }`}
              >
                <span className="text-base leading-none">{item.icon}</span>
                <span>{item.label}</span>

                {/* Active underline indicator */}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.75 bg-linear-to-r from-green-500 to-green-300 rounded-t-full animate-[slideIn_0.2s_ease]" />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default SubNavbar;