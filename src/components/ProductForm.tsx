"use client";

import { useState, useTransition } from "react";
import type { Product } from "@/types/product";
import { CATEGORIES } from "@/types/product";
import { useToast } from "@/components/Toast";

type Props = {
  product?: Product | null;
  onClose: () => void;
  onSaved: () => void;
};

export function ProductForm({ product, onClose, onSaved }: Props) {
  const { addToast } = useToast();
  const [name, setName] = useState(product?.name ?? "");
  const [category, setCategory] = useState(product?.category ?? "CPU");
  const [brand, setBrand] = useState(product?.brand ?? "");
  const [quantity, setQuantity] = useState(String(product?.quantity ?? 0));
  const [price, setPrice] = useState(String(product?.price ?? 0));
  const [description, setDescription] = useState(product?.description ?? "");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const payload = {
      name: name.trim(),
      category,
      brand: brand.trim() || null,
      quantity: parseInt(quantity, 10) || 0,
      price: parseFloat(price) || 0,
      description: description.trim() || null,
    };
    if (!payload.name) {
      setError("Name is required.");
      return;
    }

    startTransition(async () => {
      try {
        const url = product ? `/api/products/${product.id}` : "/api/products";
        const res = await fetch(url, {
          method: product ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          const msg = data.error ?? "Failed to save product";
          setError(msg);
          addToast(msg, "error");
          return;
        }
        addToast(product ? "Product updated successfully" : "Product added successfully", "success");
        onSaved();
        onClose();
      } catch {
        setError("Network error");
        addToast("Network error. Please try again.", "error");
      }
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-title"
    >
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-lg rounded-2xl border border-[var(--card-border)] bg-[var(--card)] shadow-2xl">
        <div className="border-b border-[var(--card-border)] px-6 py-4">
          <h2 id="form-title" className="text-lg font-semibold text-[var(--foreground)]">
            {product ? "Edit product" : "Add product"}
          </h2>
          <p className="mt-0.5 text-sm text-[var(--muted)]">
            {product
              ? "Update details below and save."
              : "Add a new hardware item to your inventory."}
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-[var(--foreground)]">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              placeholder="e.g. Ryzen 9 7950X3D"
              required
            />
          </div>
          <div>
            <label htmlFor="category" className="mb-1 block text-sm font-medium text-[var(--foreground)]">
              Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="brand" className="mb-1 block text-sm font-medium text-[var(--foreground)]">
              Brand
            </label>
            <input
              id="brand"
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              placeholder="e.g. AMD, NVIDIA"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="quantity" className="mb-1 block text-sm font-medium text-[var(--foreground)]">
                Quantity
              </label>
              <input
                id="quantity"
                type="number"
                min={0}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              />
            </div>
            <div>
              <label htmlFor="price" className="mb-1 block text-sm font-medium text-[var(--foreground)]">
                Unit price ($)
              </label>
              <input
                id="price"
                type="number"
                min={0}
                step={0.01}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              />
            </div>
          </div>
          <div>
            <label htmlFor="description" className="mb-1 block text-sm font-medium text-[var(--foreground)]">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              placeholder="Optional notes"
            />
          </div>
          {error && (
            <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-[var(--card-border)] px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--background)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-50"
            >
              {isPending ? "Saving…" : product ? "Update" : "Add product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
