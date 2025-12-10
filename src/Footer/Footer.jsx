import React, { useState } from "react";
import { Home, BarChart2, Clock, User } from "lucide-react";

const Footer = () => {
  const [active, setActive] = useState("Home");

  const navItems = [
    { name: "Home", icon: Home },
    { name: "Trade", icon: BarChart2 },
    { name: "History", icon: Clock },
    { name: "Profile", icon: User },
  ];

  return (
    <div className="w-full bg-black text-white p-4 ">
      <div className="flex justify-around py-3">
        {navItems.map(({ name, icon: Icon }) => (
          <button
            key={name}
            onClick={() => setActive(name)}
            className="flex flex-col items-center"
          >
            <Icon
              size={24}
              className={`${
                active === name
                  ? "text-lime-400"
                  : "text-gray-500"
              }`}
            />
            <span
              className={`text-xs mt-1 ${
                active === name
                  ? "text-lime-400"
                  : "text-gray-500"
              }`}
            >
              {name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Footer;
