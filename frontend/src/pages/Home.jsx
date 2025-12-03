import React, { useState } from 'react';
import ShortenForm from '../components/ShortenForm';
import LinkList from '../components/LinkList';
import Stats from '../components/Stats';

export default function Home() {
  const [links, setLinks] = useState([]);
  const [notification, setNotification] = useState(null);

  const handleLinkCreated = (newLink) => {
    setLinks([newLink, ...links]);
    setNotification({
      type: 'success',
      message: `Link shortened successfully!`,
    });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleError = (error) => {
    setNotification({
      type: 'error',
      message: error || 'An error occurred',
    });
    setTimeout(() => setNotification(null), 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700/50 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                LinkShrink
              </h1>
              <p className="text-slate-400 mt-2">Shorten URLs, maximize impact</p>
            </div>
            <div className="hidden sm:block text-right">
              <p className="text-2xl font-bold text-blue-400">{links.length}</p>
              <p className="text-xs text-slate-400">Links Created</p>
            </div>
          </div>
        </div>
      </header>

      {/* Notification */}
      {notification && (
        <div
          className={`fixed top-20 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-md px-6 py-3 rounded-lg text-white z-50 shadow-lg animate-slideIn ${
            notification.type === 'success' ? 'bg-emerald-500/90' : 'bg-red-500/90'
          }`}
        >
          {notification.message}
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero Stats */}
        <Stats links={links} />

        {/* Form & Quick Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Form Column */}
          <div className="md:col-span-2">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl backdrop-blur-md p-6 sm:p-8 shadow-xl hover:border-slate-600/50 transition">
              <h2 className="text-2xl sm:text-xl font-bold text-white mb-6">Shorten Your URL</h2>
              <ShortenForm onSuccess={handleLinkCreated} onError={handleError} />
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl backdrop-blur-md p-6 sm:p-8 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="p-3 bg-blue-500/20 border border-blue-500/30 rounded-lg">
                <p className="text-xs text-blue-300 mb-1">Total URLs</p>
                <p className="text-3xl font-bold text-blue-400">{links.length}</p>
              </div>
              <div className="p-3 bg-emerald-500/20 border border-emerald-500/30 rounded-lg">
                <p className="text-xs text-emerald-300 mb-1">Total Clicks</p>
                <p className="text-3xl font-bold text-emerald-400">
                  {links.reduce((sum, link) => sum + (link.clicks || 0), 0)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Links List */}
        {links.length > 0 && (
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl backdrop-blur-md p-6 sm:p-8 shadow-xl">
            <h2 className="text-2xl sm:text-xl font-bold text-white mb-6">Your Shortened Links</h2>
            <LinkList links={links} />
          </div>
        )}

        {/* Empty State */}
        {links.length === 0 && (
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl backdrop-blur-md p-12 sm:p-16 text-center shadow-xl">
            <div className="text-5xl mb-4">🔗</div>
            <p className="text-slate-400 text-lg mb-2">
              No shortened links yet
            </p>
            <p className="text-slate-500 text-sm">
              Create your first shortened link above to get started
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 mt-12 bg-slate-900/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <p className="text-slate-500 text-sm">
            &copy; 2025 LinkShrink • Made with ❤️ • <span className="text-blue-400">Fast. Reliable. Simple.</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
