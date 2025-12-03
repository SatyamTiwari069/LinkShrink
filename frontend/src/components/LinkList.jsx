import React, { useState } from 'react';

export default function LinkList({ links }) {
  const [copied, setCopied] = useState(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  if (!links || links.length === 0) {
    return <p className="text-slate-400">No links to display</p>;
  }

  return (
    <div className="space-y-3">
      {links.map((link, idx) => (
        <div
          key={idx}
          className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 hover:border-slate-500/50 transition"
        >
          {/* Mobile Layout */}
          <div className="sm:hidden">
            <div className="mb-3">
              <p className="text-xs text-slate-400 mb-1">Shortened Link:</p>
              <code className="text-xs text-blue-400 break-all bg-slate-700/50 p-2 rounded block mb-2">
                {link.short}
              </code>
              <button
                onClick={() => copyToClipboard(link.short, idx)}
                className={`w-full px-3 py-1.5 rounded text-xs font-medium transition ${
                  copied === idx
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                }`}
              >
                {copied === idx ? '✓ Copied' : 'Copy Link'}
              </button>
            </div>
            <div className="mb-2">
              <p className="text-xs text-slate-400 mb-1">Target URL:</p>
              <p className="text-xs text-slate-300 break-all">
                {link.targetUrl || link.target || 'N/A'}
              </p>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-slate-600/50">
              <div>
                <p className="text-xs text-slate-400">Clicks</p>
                <p className="text-lg font-bold text-emerald-400">{link.clicks || 0}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400">Created</p>
                <p className="text-xs text-slate-300">
                  {link.createdAt ? new Date(link.createdAt).toLocaleDateString() : 'Today'}
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden sm:grid grid-cols-12 gap-4 items-center">
            {/* Short URL */}
            <div className="col-span-3">
              <div className="flex items-center gap-2">
                <code className="text-xs text-blue-400 break-all bg-slate-700/50 p-2 rounded flex-1">
                  {link.short}
                </code>
                <button
                  onClick={() => copyToClipboard(link.short, idx)}
                  className={`px-2 py-1 rounded text-xs font-medium transition whitespace-nowrap ${
                    copied === idx
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                  }`}
                >
                  {copied === idx ? '✓' : '📋'}
                </button>
              </div>
            </div>

            {/* Target URL */}
            <div className="col-span-5">
              <p className="text-xs text-slate-400 truncate">
                {link.targetUrl || link.target || 'N/A'}
              </p>
            </div>

            {/* Clicks */}
            <div className="col-span-2">
              <p className="text-sm font-bold text-emerald-400">
                {link.clicks || 0} clicks
              </p>
            </div>

            {/* Date */}
            <div className="col-span-2">
              <p className="text-xs text-slate-400">
                {link.createdAt ? new Date(link.createdAt).toLocaleDateString() : 'Today'}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
