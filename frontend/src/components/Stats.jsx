import React from 'react';

export default function Stats({ links }) {
  const totalClicks = links.reduce((sum, link) => sum + (link.clicks || 0), 0);

  return (
    <div className="grid md:grid-cols-4 gap-4 mb-8">
      {/* Total URLs */}
      <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/30 rounded-lg p-4 backdrop-blur-sm">
        <div className="text-2xl mb-1">🔗</div>
        <p className="text-blue-300 text-xs font-semibold">TOTAL URLS</p>
        <p className="text-2xl font-bold text-blue-400 mt-2">{links.length}</p>
      </div>

      {/* Total Clicks */}
      <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/30 rounded-lg p-4 backdrop-blur-sm">
        <div className="text-2xl mb-1">📊</div>
        <p className="text-emerald-300 text-xs font-semibold">TOTAL CLICKS</p>
        <p className="text-2xl font-bold text-emerald-400 mt-2">{totalClicks}</p>
      </div>

      {/* Avg Clicks */}
      <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 border border-purple-500/30 rounded-lg p-4 backdrop-blur-sm">
        <div className="text-2xl mb-1">📈</div>
        <p className="text-purple-300 text-xs font-semibold">AVG CLICKS</p>
        <p className="text-2xl font-bold text-purple-400 mt-2">
          {links.length > 0 ? Math.round(totalClicks / links.length) : 0}
        </p>
      </div>

      {/* Status */}
      <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 border border-cyan-500/30 rounded-lg p-4 backdrop-blur-sm">
        <div className="text-2xl mb-1">✨</div>
        <p className="text-cyan-300 text-xs font-semibold">STATUS</p>
        <p className="text-sm font-bold text-cyan-400 mt-2">Running</p>
      </div>
    </div>
  );
}
