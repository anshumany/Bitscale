"use client";

import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import DashboardGrid from "../components/DashboardGrid";
import FindPeopleModal from "../components/FindPeopleModal";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar onOpenFindPeople={() => setOpen(true)} />

        <main className="px-10 py-8 max-w-7xl w-full mx-auto">
          <DashboardGrid onOpen={() => setOpen(true)} />
        </main>
      </div>

      <FindPeopleModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
