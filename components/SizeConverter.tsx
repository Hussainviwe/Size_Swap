"use client"

import { useState, useMemo } from "react"
import { categories, type Category, type SizeRow } from "@/data/sizes"

function CategoryCard({ category }: { category: Category }) {
  const [fromRegionKey, setFromRegionKey] = useState(category.regions[0].key)
  const [selectedSize, setSelectedSize] = useState("")

  const availableSizes = useMemo(() => {
    return category.sizes
      .map((row) => row[fromRegionKey])
      .filter((v): v is string => !!v)
  }, [category, fromRegionKey])

  const matchedRow: SizeRow | null = useMemo(() => {
    if (!selectedSize) return null
    return category.sizes.find((row) => row[fromRegionKey] === selectedSize) ?? null
  }, [category, fromRegionKey, selectedSize])

  function handleRegionChange(key: string) {
    setFromRegionKey(key)
    setSelectedSize("")
  }

  const otherRegions = category.regions.filter((r) => r.key !== fromRegionKey)
  const fromRegion = category.regions.find((r) => r.key === fromRegionKey)!

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
        {/* Card header */}
        <div className="px-6 py-4 flex items-center gap-2 border-b border-stone-100">
          <span className="text-xl">{category.icon}</span>
          <h2 className="font-bold text-stone-900 text-lg tracking-tight">{category.label}</h2>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Region Selection */}
            <div>
              <h3 className="text-[11px] font-bold text-stone-400 mb-3 uppercase tracking-widest">
                Your Region
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.regions.map((r) => {
                  const isActive = fromRegionKey === r.key
                  return (
                    <button
                      key={r.key}
                      onClick={() => handleRegionChange(r.key)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors border ${isActive
                          ? "bg-orange-500 text-white border-orange-500"
                          : "bg-white text-stone-600 border-stone-200 hover:border-stone-300 hover:bg-stone-50"
                        }`}
                    >
                      <span className="text-base">{r.flag}</span>
                      {r.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-[11px] font-bold text-stone-400 mb-3 uppercase tracking-widest">
                Your Size in {fromRegion.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {availableSizes.map((size) => {
                  const isActive = selectedSize === size
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold font-mono transition-colors border ${isActive
                          ? "bg-stone-800 text-white border-stone-800"
                          : "bg-white text-stone-700 border-stone-200 hover:border-stone-300 hover:bg-stone-50"
                        }`}
                    >
                      {size}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Results Area */}
          <div className="mt-10 border-t border-stone-100 pt-8">
            {matchedRow ? (
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between bg-stone-50 border border-stone-200 p-6 rounded-2xl">
                  <div>
                    <p className="text-[11px] font-bold text-stone-400 uppercase tracking-widest mb-1">
                      Your Size
                    </p>
                    <div className="flex items-center gap-3">
                      <span className="text-4xl font-black font-mono tracking-tight text-stone-900">{selectedSize}</span>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-stone-500">{fromRegion.flag} {fromRegion.label}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {otherRegions.map((region) => (
                    <div
                      key={region.key}
                      className="bg-white border border-stone-200 rounded-xl p-4 flex flex-col justify-between hover:border-stone-300 hover:shadow-sm transition-all"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">{region.flag}</span>
                        <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">
                          {region.label}
                        </span>
                      </div>
                      <span className="font-bold font-mono text-stone-900 text-xl tracking-tight">
                        {matchedRow[region.key] ?? "—"}
                      </span>
                    </div>
                  ))}
                </div>

                {category.note && (
                  <p className="text-xs text-stone-500 flex items-start gap-2 bg-stone-50 p-3 rounded-lg border border-stone-100 mt-2">
                    <span className="text-orange-500">ℹ️</span>
                    <span>{category.note}</span>
                  </p>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <span className="text-4xl mb-3">{category.icon}</span>
                <p className="text-sm text-stone-400">Pick your size above to see conversions</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full Size Chart */}
      <div className="mt-4">
        <h3 className="text-[11px] font-bold text-stone-400 mb-4 uppercase tracking-widest px-1">
          Full Size Chart — {category.label}
        </h3>
        <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-stone-50 border-b border-stone-200">
                <tr>
                  {category.regions.map((r) => (
                    <th key={r.key} className="px-4 py-3 font-semibold text-stone-600 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <span>{r.flag}</span>
                        <span>{r.label}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {category.sizes.map((row, i) => {
                  const isHighlighted = matchedRow === row
                  return (
                    <tr
                      key={i}
                      className={`transition-colors ${isHighlighted
                          ? "bg-orange-50/50"
                          : "hover:bg-stone-50/80"
                        }`}
                    >
                      {category.regions.map((r) => (
                        <td
                          key={r.key}
                          className={`px-4 py-3 whitespace-nowrap font-mono ${isHighlighted && r.key === fromRegionKey
                              ? "text-orange-600 font-bold"
                              : isHighlighted
                                ? "text-stone-900 font-semibold"
                                : "text-stone-600 font-medium"
                            }`}
                        >
                          {row[r.key] ?? "—"}
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function SizeConverter() {
  const [activeId, setActiveId] = useState(categories[0].id)
  const activeCategory = categories.find((c) => c.id === activeId)!

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Header */}
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-4">
          <div className="w-10 h-10 border-2 border-stone-200 bg-stone-50 rounded-lg flex items-center justify-center text-stone-300">
            <img src="/logo.png" alt="Logo" className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-stone-900 leading-none">SizeSwap</h1>
            <p className="text-stone-400 text-xs mt-1">Global clothing size converter</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 flex flex-col gap-8">
        {/* Category Selection */}
        <div>
          <h3 className="text-[11px] font-bold text-stone-400 mb-3 uppercase tracking-widest px-1">
            Category
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {categories.map((cat) => {
              const isActive = activeId === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveId(cat.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all border ${isActive
                      ? "bg-[#111] text-white border-[#111]"
                      : "bg-white text-stone-600 border-stone-200 hover:border-stone-300 hover:bg-stone-50"
                    }`}
                >
                  <span className="text-lg">{cat.icon}</span>
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Category Content */}
        <CategoryCard key={activeId} category={activeCategory} />
      </main>

      <footer className="max-w-5xl mx-auto px-6 pb-12 text-left">
        <p className="text-xs text-stone-400">
          Size charts are approximate. Always check a brand's specific size guide before purchasing.
        </p>
      </footer>
    </div>
  )
}
