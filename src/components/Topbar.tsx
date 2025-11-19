"use client";

import { useEffect, useState } from "react";
import { PlusIcon, MoonIcon, SunIcon } from "@heroicons/react/24/outline";

export default function Topbar({ onOpenFindPeople }: { onOpenFindPeople: () => void }) {
  const [dark, setDark] = useState(false);
  const [searchFocus, setSearchFocus] = useState(false);

  useEffect(() => {
    const t = localStorage.getItem("bitscale:theme");
    setDark(t === "dark");
    document.documentElement.setAttribute("data-theme", t === "dark" ? "dark" : "light");
  }, []);

  function toggleTheme() {
    const newDark = !dark;
    setDark(newDark);
    document.documentElement.setAttribute("data-theme", newDark ? "dark" : "light");
    localStorage.setItem("bitscale:theme", newDark ? "dark" : "light");
  }

  return (
    <header
      className="flex items-center justify-between bg-white border-b px-6 py-4 card-soft"
      style={{ position: "sticky", top: 0, zIndex: 40 }}
    >
      <div className="flex items-center gap-6">
        <h1 className="text-xl font-semibold">Welcome back, Tim!</h1>

        <div
          className={`flex items-center bg-gray-50 border rounded-md ${
            searchFocus ? "ring-2 ring-indigo-200" : ""
          }`}
        >
          <input
            onFocus={() => setSearchFocus(true)}
            onBlur={() => setSearchFocus(false)}
            placeholder="Search grids and workbooks..."
            className="px-3 py-2 text-sm bg-transparent outline-none w-64"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onOpenFindPeople}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-md shadow-sm hover:bg-indigo-700"
        >
          <PlusIcon className="w-4 h-4" />
          New Grid
        </button>

        <button title="Toggle theme" onClick={toggleTheme} className="p-2 rounded hover:bg-gray-100">
          {dark ? (
            <SunIcon className="w-5 h-5 text-yellow-400" />
          ) : (
            <MoonIcon className="w-5 h-5 text-gray-600" />
          )}
        </button>

        {/* FIXED AVATAR - Always loads correctly */}
        <img
          src="https://api.dicebear.com/7.x/personas/svg?seed=Bitscale"
          className="w-9 h-9 rounded-full border shadow-sm"
          alt="User avatar"
        />
      </div>
    </header>
  );
}
