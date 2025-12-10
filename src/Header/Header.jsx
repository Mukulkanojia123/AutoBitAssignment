import React, { useState } from "react";
import { Menu, Filter } from "lucide-react";

const Header = () => {
  const tabs = ["Favourites", "Forex", "Crypto", "Indices", "Derivatives"];
  const [active, setActive] = useState("Forex");

  return (
    <div className="w-full bg-black text-white px-4 py-4">

      {/* Top Row: Menu + Filter */}
      <div className="flex items-center justify-between mb-4">
        <Menu size={28} className="text-white" />
        <Filter size={26} className="text-white" />
      </div>

      {/* Tabs */}
      <div className=" w-full flex justify-around items-center gap-6 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`text-sm font-medium transition-colors ${
              active === tab ? "text-white" : "text-gray-500"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Header;
