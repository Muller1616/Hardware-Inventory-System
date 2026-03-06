"use client";

import { useState, useEffect, useTransition, useMemo } from "react";
import type { Product } from "@/types/product";
import { ProductForm } from "./ProductForm";
import { StatsCards } from "./StatsCards";
import { useToast } from "@/components/Toast";

const LOW_STOCK = 5;

const categoryColors: Record<string, string> = {
  CPU: "bg-rose-500/15 text-rose-700 dark:text-rose-300",
  GPU: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
  RAM: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  Storage: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  Motherboard: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  PSU: "bg-orange-500/15 text-orange-700 dark:text-orange-300",
  Cooling: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300",
  Case: "bg-slate-500/15 text-slate-700 dark:text-slate-300",
  Other: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300",
};

function getCategoryClass(cat: string) {
  return categoryColors[cat] ?? categoryColors.Other;
}

type ProductTableProps = {
  search?: string;
  addFormOpen?: boolean;
  onCloseAddForm?: () => void;
};

export function ProductTable({
  search = "",
  addFormOpen = false,
  onCloseAddForm,
}: ProductTableProps) {
  const { addToast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [deletePending, setDeletePending] = useState(false);
  const [isPending, startTransition] = useTransition();

  // When page requests "add form" (e.g. from TopBar), open it and clear the trigger
  useEffect(() => {
    if (addFormOpen) {
      setEditing(null);
      setShowForm(true);
      onCloseAddForm?.();
    }
  }, [addFormOpen, onCloseAddForm]);

  async function fetchProducts() {
    const res = await fetch("/api/products");
    if (res.ok) {
      const data = await res.json();
      setProducts(data);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  const filtered = useMemo(() => {
    const q = (search ?? "").trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.brand?.toLowerCase().includes(q) ?? false) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, search]);

  function openEdit(p: Product) {
    setEditing(p);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditing(null);
    onCloseAddForm?.();
  }

  function handleSaved() {
    startTransition(() => fetchProducts());
  }

  function requestDelete(p: Product) {
    setProductToDelete(p);
  }

  function cancelDelete() {
    if (!deletePending) setProductToDelete(null);
  }

  async function confirmDelete() {
    if (!productToDelete) return;
    setDeletePending(true);
    try {
      const res = await fetch(`/api/products/${productToDelete.id}`, { method: "DELETE" });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== productToDelete.id));
        setProductToDelete(null);
        addToast("Product deleted successfully", "success");
      } else {
        addToast("Failed to delete product.", "error");
      }
    } finally {
      setDeletePending(false);
    }
  }

  return (
    <>
      <div className="space-y-6">
        <StatsCards products={products} />

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] shadow-sm">
          {loading ? (
            <TableSkeleton />
          ) : filtered.length === 0 ? (
            <EmptyState
              hasProducts={products.length > 0}
              onAdd={() => {
                setEditing(null);
                setShowForm(true);
              }}
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[var(--card-border)] bg-[var(--background)]">
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Product
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Category
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Brand
                    </th>
                    <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Qty
                    </th>
                    <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Unit price
                    </th>
                    <th className="w-0 px-5 py-3.5" aria-label="Actions" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--card-border)]">
                  {filtered.map((p) => (
                    <tr
                      key={p.id}
                      className="transition-colors hover:bg-[var(--background)]/50"
                    >
                      <td className="px-5 py-3.5">
                        <div>
                          <p className="font-medium text-[var(--foreground)]">
                            {p.name}
                          </p>
                          {p.description && (
                            <p className="mt-0.5 max-w-xs truncate text-sm text-[var(--muted)]">
                              {p.description}
                            </p>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex rounded-md px-2.5 py-0.5 text-xs font-medium ${getCategoryClass(p.category)}`}
                        >
                          {p.category}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-[var(--muted)]">
                        {p.brand ?? "—"}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <span
                          className={
                            p.quantity > 0 && p.quantity <= LOW_STOCK
                              ? "font-medium text-amber-600 dark:text-amber-400"
                              : "text-[var(--foreground)]"
                          }
                        >
                          {p.quantity}
                        </span>
                        {p.quantity > 0 && p.quantity <= LOW_STOCK && (
                          <span className="ml-1 text-xs text-amber-600 dark:text-amber-400">
                            Low
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-sm tabular-nums text-[var(--foreground)]">
                        ${Number(p.price).toFixed(2)}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(p)}
                            className="rounded-lg p-2 text-[var(--muted)] transition-colors hover:bg-[var(--accent-muted)] hover:text-[var(--accent)]"
                            title="Edit"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => requestDelete(p)}
                            className="rounded-lg p-2 text-[var(--muted)] transition-colors hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400"
                            title="Delete"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <ProductForm
          product={editing}
          onClose={closeForm}
          onSaved={handleSaved}
        />
      )}

      {productToDelete && (
        <DeleteConfirmModal
          productName={productToDelete.name}
          onCancel={cancelDelete}
          onConfirm={confirmDelete}
          isPending={deletePending}
        />
      )}
    </>
  );
}

function DeleteConfirmModal({
  productName,
  onCancel,
  onConfirm,
  isPending,
}: {
  productName: string;
  onCancel: () => void;
  onConfirm: () => void;
  isPending: boolean;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-title"
      aria-describedby="delete-description"
    >
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onCancel}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md rounded-2xl border border-red-200 bg-[var(--card)] p-6 shadow-2xl dark:border-red-900/50">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
            <AlertTriangleIcon className="h-6 w-6 text-red-600 dark:text-red-400" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 id="delete-title" className="text-lg font-semibold text-[var(--foreground)]">
              Delete product?
            </h2>
            <p id="delete-description" className="mt-1 text-sm text-[var(--muted)]">
              This action cannot be undone. The product{" "}
              <span className="font-medium text-[var(--foreground)]">&quot;{productName}&quot;</span>{" "}
              will be permanently removed from inventory.
            </p>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            className="flex-1 rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--background)] disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isPending}
            className="flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700 disabled:opacity-50"
          >
            {isPending ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

function AlertTriangleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
  );
}

function TableSkeleton() {
  return (
    <div className="animate-pulse space-y-4 p-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="flex gap-4">
          <div className="h-5 flex-1 rounded bg-[var(--card-border)]" />
          <div className="h-5 w-20 rounded bg-[var(--card-border)]" />
          <div className="h-5 w-24 rounded bg-[var(--card-border)]" />
          <div className="h-5 w-12 rounded bg-[var(--card-border)]" />
          <div className="h-5 w-16 rounded bg-[var(--card-border)]" />
        </div>
      ))}
    </div>
  );
}

function EmptyState({
  hasProducts,
  onAdd,
}: {
  hasProducts: boolean;
  onAdd: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent-muted)]">
        <BoxIcon className="h-8 w-8 text-[var(--accent)]" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-[var(--foreground)]">
        {hasProducts ? "No matching products" : "No products yet"}
      </h3>
      <p className="mt-2 max-w-sm text-sm text-[var(--muted)]">
        {hasProducts
          ? "Try a different search or clear the search box."
          : "Add your first hardware product to start tracking inventory."}
      </p>
      {!hasProducts && (
        <button
          type="button"
          onClick={onAdd}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[var(--accent-hover)]"
        >
          <PlusIcon className="h-5 w-5" />
          Add product
        </button>
      )}
    </div>
  );
}

function PencilIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.897L6 18l.8-2.685a4.5 4.5 0 011.897-1.897l8.932-8.931zm0 0L19.5 7.125" />
    </svg>
  );
}

function TrashIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}

function BoxIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  );
}
