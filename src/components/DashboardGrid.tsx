"use client";

import { useEffect, useState } from "react";

const sampleRows = [
  { name: "Workbook - Testing design ideas", editor: "Sam Taylor", lastEdited: "06 Aug 2025" },
  { name: "LinkedIn", editor: "Chris Parker", lastEdited: "06 Aug 2025" },
  { name: "Sales nav", editor: "Jone Doe", lastEdited: "06 Aug 2025" },
  { name: "find company", editor: "Alex Morgan", lastEdited: "06 Aug 2025" },
  { name: "import csv", editor: "Drew Wilson", lastEdited: "06 Aug 2025" },
];

export default function DashboardGrid({ onOpen }: { onOpen: () => void }) {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // simulate loading for 650ms
    const t = setTimeout(() => {
      setRows(sampleRows);
      setLoading(false);
    }, 650);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">My Grids</h2>

        <div className="flex items-center gap-2">
          <button className="px-3 py-1 border rounded-md">Starred</button>
          <button onClick={onOpen} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-md">Find People</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 text-xs">
              <th className="py-2">Name</th>
              <th>Edited by</th>
              <th>Last edited</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              // skeleton 5 rows
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b">
                  <td className="py-5"><div className="w-64 h-4 skeleton"></div></td>
                  <td><div className="w-32 h-4 skeleton"></div></td>
                  <td><div className="w-24 h-4 skeleton"></div></td>
                  <td className="text-right"><div className="w-6 h-4 skeleton inline-block"></div></td>
                </tr>
              ))
            ) : (
              rows.map((r, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="py-4">{r.name}</td>
                  <td>{r.editor}</td>
                  <td>{r.lastEdited}</td>
                  <td className="text-right"><button className="px-2 py-1 hover:bg-gray-100 rounded">•••</button></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
