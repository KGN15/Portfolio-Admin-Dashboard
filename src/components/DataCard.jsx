import React, { useState } from "react"

const DataCard = ({ title, data, timestamp }) => {
  const [expanded, setExpanded] = useState(false)
  const isObject = data && typeof data === "object" && !Array.isArray(data)
  const entries = isObject ? Object.entries(data) : []

  // Format date nicely
  const formatDate = date =>
    date ? new Date(date).toLocaleString() : '—'

  return (
    <div className="mb-6 cursor-pointer" onClick={() => setExpanded(!expanded)}>
      <div className="relative bg-[#0d1117]/95 rounded-3xl p-5 border border-gray-800 shadow-xl backdrop-blur-xl transition hover:scale-[1.01] duration-300">

        {/* Glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-purple-600/10 opacity-40 pointer-events-none" />

        {/* Header */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-white tracking-wide">{title}</h3>
          {/* Timestamp */}
          {timestamp && (
            <span className="text-gray-400 text-xs ml-2 whitespace-nowrap">
              {formatDate(timestamp)}
            </span>
          )}
        </div>

        {/* Collapsible Content */}
        {expanded && (
          <div className="flex flex-col gap-3 mt-2">
            {isObject
              ? entries.map(([key, value]) => (
                  <div key={key} className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-4 bg-[#161b22]/70 border border-gray-700 rounded-xl px-3 py-2 hover:bg-[#1c2128]/80 transition">
                    <span className="text-gray-400 text-sm capitalize whitespace-nowrap">{key}</span>
                    <span className="text-white text-sm text-left font-mono whitespace-pre-wrap break-words overflow-auto max-h-32 scrollbar-thin scrollbar-thumb-gray-700">
                      {typeof value === "object" ? JSON.stringify(value, null, 2) : String(value)}
                    </span>
                  </div>
                ))
              : <p className="text-gray-300 text-sm whitespace-pre-wrap break-words">{String(data ?? "")}</p>
            }
          </div>
        )}

        {/* Bottom Glow */}
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full opacity-60 blur-sm" />
      </div>
    </div>
  )
}

export default DataCard