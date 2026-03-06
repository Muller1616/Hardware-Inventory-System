"use client";

import { useState, useCallback } from "react";
import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";
import { ProductTable } from "@/components/ProductTable";

function AddProductButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
    >
      <PlusIcon className="h-5 w-5" />
      Add product
    </button>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}

export default function DashboardPage() {
  const [search, setSearch] = useState("");
  const [addFormOpen, setAddFormOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Sidebar />
      <div className="pl-64">
        <TopBar
          title="Inventory"
          subtitle="Manage CPUs, GPUs, RAM, and other hardware"
          backHref="/"
          searchValue={search}
          onSearchChange={setSearch}
          action={<AddProductButton onClick={() => setAddFormOpen(true)} />}
        />
        <main className="p-6">
          <ProductTable
            search={search}
            addFormOpen={addFormOpen}
            onCloseAddForm={useCallback(() => setAddFormOpen(false), [])}
          />
        </main>
      </div>
    </div>
  );
}
