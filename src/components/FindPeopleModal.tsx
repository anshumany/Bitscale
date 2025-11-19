"use client";

import { XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

export default function FindPeopleModal({ open, onClose }: { open: boolean; onClose: () => void; }) {
  const [keyword, setKeyword] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-6">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div className="relative w-full max-w-6xl card modal-animate" style={{ overflow: "hidden" }}>
        {/* header (sticky) */}
        <div className="flex items-center justify-between p-4 border-b bg-opacity-80" style={{ backdropFilter: "blur(6px)", background: "linear-gradient(180deg, rgba(255,255,255,0.6), rgba(255,255,255,0.5))" }}>
          <h3 className="text-lg font-semibold">Find People</h3>
          <button onClick={onClose}><XMarkIcon className="w-6 h-6" /></button>
        </div>

        <div className="flex">
          {/* left filters */}
          <aside className="w-96 p-6 border-r bg-gray-50">
            <label className="block text-xs mb-1">People Keyword</label>
            <input className="w-full px-3 py-2 rounded border mb-4" value={keyword} onChange={(e)=>setKeyword(e.target.value)} placeholder="Enter single keyword..." />

            <label className="block text-xs mb-1">Job Title</label>
            <input className="w-full px-3 py-2 rounded border mb-4" placeholder="e.g. Manager, Software Engineer" />

            <label className="block text-xs mb-1">Company Website</label>
            <input className="w-full px-3 py-2 rounded border mb-4" placeholder="e.g. linkedin.com" />

            <div className="flex gap-2 mt-4">
              <button className="px-4 py-2 bg-indigo-600 text-white rounded">Preview Results</button>
              <button className="px-4 py-2 border rounded">Save Search</button>
            </div>
          </aside>

          {/* right preview */}
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center text-gray-600">
            <img src="/empty-preview.svg" alt="empty" className="max-w-xs mb-4 opacity-80" />
            <p className="max-w-md">Start your company search by applying any filter on the left. Preview results here and import.</p>
            <button className="mt-6 px-4 py-2 bg-indigo-50 text-indigo-700 rounded">Unlock 100,000 leads</button>
          </div>
        </div>
      </div>
    </div>
  );
}
