import React, { useState, useMemo } from 'react';
import { MessageCircle, MapPin, Star, ExternalLink, CheckCircle2, Search, Filter } from 'lucide-react';
import businessData from './dataset.json';

const BusinessRow = ({ business, isDone, onToggleDone }) => {
  const { title, totalScore, street, phone, categoryName, url } = business;

  const cleanPhone = phone ? phone.replace(/[^\d]/g, '') : null;
  
  // Custom Sales Pitch Message
  const message = `Hi Sir/Madam, I noticed that your business, *${title}*, located at *${street}*, doesn't seem to have a website yet.

I specialize in building premium, high-performance websites that help businesses grow. I'd love to help you establish a strong online presence.

You can check out my portfolio here:
🌐 https://aadithyan.in
🚀 https://visual.ai.aadithyan.in/

Let me know if you're interested in a quick chat!`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = cleanPhone ? `https://wa.me/${cleanPhone}?text=${encodedMessage}` : null;

  return (
    <div className={`glass glass-card mb-3 p-4 rounded-xl flex flex-col md:flex-row items-center gap-4 transition-all ${isDone ? 'opacity-60 grayscale-[0.5] border-green-500/30' : ''}`}>
      {/* Status Indicator */}
      <div className="hidden md:block">
        <button 
          onClick={onToggleDone}
          className={`p-2 rounded-full transition-colors ${isDone ? 'text-green-400 bg-green-400/10' : 'text-white/20 hover:text-white/40'}`}
        >
          <CheckCircle2 size={24} />
        </button>
      </div>

      {/* Main Info */}
      <div className="flex-grow min-w-0 w-full md:w-auto">
        <div className="flex items-center gap-3 mb-1">
          <h3 className={`text-lg font-bold truncate ${isDone ? 'line-through text-white/50' : 'text-white'}`}>
            {title}
          </h3>
          <span className="shrink-0 bg-blue-500/10 text-blue-300 text-[10px] px-2 py-0.5 rounded-full border border-blue-500/20 uppercase font-bold tracking-tighter">
            {categoryName}
          </span>
        </div>
        
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/60">
          <div className="flex items-center gap-1">
            <Star size={14} className="text-yellow-400" fill="currentColor" />
            <span>{totalScore || 'N/A'}</span>
          </div>
          <div className="flex items-center gap-1 truncate max-w-[300px]">
            <MapPin size={14} className="text-blue-400 shrink-0" />
            <span className="truncate">{street}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 shrink-0 w-full md:w-auto justify-end">
        {/* Mobile Done Toggle */}
        <button 
          onClick={onToggleDone}
          className={`md:hidden flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-bold text-xs transition-all ${isDone ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-white/60'}`}
        >
          <CheckCircle2 size={16} />
          {isDone ? 'Done' : 'Mark'}
        </button>

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-green-500/80 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-lg text-xs transition-all active:scale-95"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
        ) : (
          <div className="flex items-center justify-center gap-2 bg-white/5 text-white/20 py-2 px-4 rounded-lg text-xs border border-white/5 cursor-not-allowed">
            <MessageCircle size={16} />
            No Phone
          </div>
        )}

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-blue-600/80 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg text-xs transition-all active:scale-95 border border-white/10"
        >
          <ExternalLink size={16} />
          Maps
        </a>
      </div>
    </div>
  );
};

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [doneItems, setDoneItems] = useState(() => {
    const saved = localStorage.getItem('done_businesses');
    return saved ? JSON.parse(saved) : {};
  });

  const toggleDone = (id) => {
    const newDone = { ...doneItems, [id]: !doneItems[id] };
    setDoneItems(newDone);
    localStorage.setItem('done_businesses', JSON.stringify(newDone));
  };

  const filteredData = useMemo(() => {
    return businessData
      .filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.categoryName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.street?.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .slice(0, 200); // Limiting to 200 for performance, can be adjusted
  }, [searchTerm]);

  return (
    <div className="min-h-screen p-4 md:p-8 selection:bg-blue-500/30">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-2">
              Business Directory
            </h1>
            <p className="text-white/50 text-sm">
              Showing {filteredData.length} of {businessData.length} businesses
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative group w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-blue-400 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, category, or street..." 
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all placeholder:text-white/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </header>

        {/* List Content */}
        <main>
          {filteredData.length > 0 ? (
            filteredData.map((business, index) => {
              // Unique ID using title + street
              const id = `${business.title}-${business.street}`;
              return (
                <BusinessRow 
                  key={id} 
                  business={business} 
                  isDone={!!doneItems[id]}
                  onToggleDone={() => toggleDone(id)}
                />
              );
            })
          ) : (
            <div className="glass p-12 rounded-3xl text-center border-dashed border-2 border-white/10">
              <p className="text-white/40 italic">No businesses found matching your search.</p>
            </div>
          )}
        </main>

        <footer className="mt-12 pt-8 border-t border-white/5 text-center text-white/20 text-[10px] uppercase tracking-[0.2em] font-bold">
          Business Contact Manager • {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}

export default App;
