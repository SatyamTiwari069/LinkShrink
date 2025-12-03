import React, { useState } from 'react';
import axios from 'axios';

export default function ShortenForm({ onSuccess, onError }) {
  const [url, setUrl] = useState('');
  const [brand, setBrand] = useState('');
  const [preferredSlug, setPreferredSlug] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shortUrlResult, setShortUrlResult] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('/api/shorten', {
        url,
        brand: brand || undefined,
        preferredSlug: preferredSlug || undefined,
      });

      const linkData = {
        ...response.data,
        clicks: 0,
        createdAt: new Date().toISOString(),
      };

      setShortUrlResult(response.data.short);
      onSuccess(linkData);

      // Reset form
      setUrl('');
      setBrand('');
      setPreferredSlug('');
    } catch (err) {
      const message =
        err.response?.data?.error || err.message || 'Failed to shorten URL';
      onError(message);
    } finally {
      setLoading(false);
    }
  };

  const copyShortUrl = () => {
    navigator.clipboard.writeText(shortUrlResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* URL Input */}
      <div>
        <label className="block text-sm font-semibold text-slate-200 mb-3">
          🔗 URL to Shorten
        </label>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com/very/long/path"
          required
          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
        <p className="text-xs text-slate-400 mt-2">Include http:// or https://</p>
      </div>

      {/* Brand Input */}
      <div>
        <label className="block text-sm font-semibold text-slate-200 mb-3">
          🏷️ Brand (Optional)
        </label>
        <input
          type="text"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="my-brand"
          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
        <p className="text-xs text-slate-400 mt-2">3-50 characters, lowercase letters and hyphens</p>
      </div>

      {/* Preferred Slug Input */}
      <div>
        <label className="block text-sm font-semibold text-slate-200 mb-3">
          ⚡ Custom Slug (Optional)
        </label>
        <input
          type="text"
          value={preferredSlug}
          onChange={(e) => setPreferredSlug(e.target.value)}
          placeholder="my-link"
          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
        <p className="text-xs text-slate-400 mt-2">
          Leave blank for auto-generated. Must be unique and 3-50 characters.
        </p>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading || !url}
        className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-slate-500 disabled:to-slate-500 text-white font-bold py-3 px-4 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <span className="animate-spin">⟳</span> Shortening...
          </>
        ) : (
          <>
            ✨ Shorten URL
          </>
        )}
      </button>

      {/* Result Display */}
      {shortUrlResult && (
        <div className="mt-6 p-4 bg-emerald-500/20 border border-emerald-500/30 rounded-lg">
          <p className="text-xs text-emerald-300 mb-2">Your shortened link:</p>
          <div className="flex items-center gap-2">
            <code className="flex-1 text-sm text-emerald-300 break-all bg-slate-700/50 p-2 rounded">
              {shortUrlResult}
            </code>
            <button
              type="button"
              onClick={copyShortUrl}
              className={`px-3 py-2 rounded font-medium text-sm transition whitespace-nowrap ${
                copied
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
              }`}
            >
              {copied ? '✓ Copied' : 'Copy'}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
