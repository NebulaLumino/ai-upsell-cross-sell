"use client";

import { useState } from "react";

export default function UpsellCrossSellPage() {
  const [form, setForm] = useState({
    productsInCart: "",
    purchaseHistory: "",
    catalogCategories: "",
    marginPerProduct: "",
    seasonality: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const generate = async () => {
    if (!form.productsInCart || !form.catalogCategories) {
      setError("Please fill in products in cart and catalog categories.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent mb-2">
            Upsell/Cross-sell Recommendation Generator
          </h1>
          <p className="text-gray-400">Generate data-driven upsell and cross-sell product recommendations</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-xl font-semibold text-gray-200">Recommendation Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Products in Cart *</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-500 resize-none"
                rows={3}
                placeholder="e.g., Wireless headphones ($149), Phone case ($29)..."
                value={form.productsInCart}
                onChange={(e) => setForm({ ...form, productsInCart: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Customer Purchase History</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-500 resize-none"
                rows={2}
                placeholder="e.g., Previously purchased speakers and cables; first-time buyer..."
                value={form.purchaseHistory}
                onChange={(e) => setForm({ ...form, purchaseHistory: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Catalog Categories *</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-500 resize-none"
                rows={2}
                placeholder="e.g., Electronics, Accessories, Audio, Wearables, Smart Home..."
                value={form.catalogCategories}
                onChange={(e) => setForm({ ...form, catalogCategories: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Margin Per Product</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-500"
                  placeholder="e.g., Headphones: 45%, Case: 60%"
                  value={form.marginPerProduct}
                  onChange={(e) => setForm({ ...form, marginPerProduct: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Seasonality</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-500"
                  placeholder="e.g., Q4 Holiday Season"
                  value={form.seasonality}
                  onChange={(e) => setForm({ ...form, seasonality: e.target.value })}
                />
              </div>
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              onClick={generate}
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
            >
              {loading ? "Generating..." : "Generate Recommendations"}
            </button>
          </div>

          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">Generated Recommendations</h2>
            {result ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {result}
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-600">
                <p>Your recommendations will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
