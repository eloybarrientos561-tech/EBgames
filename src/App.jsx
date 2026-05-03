import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Search, 
  Globe, 
  LayoutGrid, 
  X, 
  Maximize2, 
  ChevronRight,
  TrendingUp,
  Ghost
} from 'lucide-react';
import gamesData from './games.json';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGame, setSelectedGame] = useState(null);
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const filteredGames = useMemo(() => {
    return gamesData.filter(game => 
      game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const categories = Array.from(new Set(gamesData.map(g => g.category)));

  return (
    <div id="eb-games-app" className="flex h-screen overflow-hidden bg-cyber-dark selection:bg-neon-blue/30">
      {/* Sidebar Navigation */}
      <aside 
        id="sidebar"
        className={`${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 border-r border-white/5 bg-cyber-gray flex flex-col`}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-neon-blue to-neon-purple rounded-lg flex items-center justify-center font-bold text-cyber-dark">
            EB
          </div>
          {isSidebarOpen && (
            <span className="font-display font-bold tracking-tight text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 uppercase">
              EB Games
            </span>
          )}
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <NavItem 
            icon={<LayoutGrid size={20} />} 
            label="Home" 
            active={activeTab === 'home'} 
            expanded={isSidebarOpen}
            onClick={() => setActiveTab('home')} 
          />
          <NavItem 
            icon={<Gamepad2 size={20} />} 
            label="Games" 
            active={activeTab === 'games'} 
            expanded={isSidebarOpen}
            onClick={() => setActiveTab('games')} 
          />
          <NavItem 
            icon={<Globe size={20} />} 
            label="Browser" 
            active={activeTab === 'browser'} 
            expanded={isSidebarOpen}
            onClick={() => setActiveTab('browser')} 
          />
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-2 hover:bg-white/5 rounded-lg transition-colors text-white/40 hover:text-white"
          >
            {isSidebarOpen ? <X size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main id="main-content" className="flex-1 flex flex-col min-w-0 relative">
        
        {/* Header Strip */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-cyber-dark/50 backdrop-blur-md z-10">
          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
            <input 
              type="text" 
              placeholder="Discover games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-neon-blue/50 focus:ring-1 focus:ring-neon-blue/20 transition-all"
            />
          </div>
          <div className="flex items-center gap-4 text-white/60">
             <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full text-xs font-medium border border-white/10">
                <Ghost size={14} className="text-neon-blue" />
                <span>Stealth Mode Active</span>
             </div>
          </div>
        </header>

        {/* Scrollable Viewport */}
        <div className="flex-1 overflow-y-auto p-8 relative">
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <motion.section 
                key="home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-12"
              >
                {/* Hero section */}
                <div className="relative rounded-3xl overflow-hidden aspect-[21/9] bg-gradient-to-r from-neon-purple/20 to-neon-blue/20 flex items-center px-12 border border-white/10 group">
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
                  <div className="relative space-y-4 max-w-xl">
                    <h1 className="text-5xl font-display font-bold leading-tight uppercase">
                      EB Games <span className="text-neon-blue">Digital</span> Arcade.
                    </h1>
                    <p className="text-lg text-white/60 leading-relaxed">
                      Hand-curated, unblocked, and performance-tuned games for the discerning casual player.
                    </p>
                    <button 
                      onClick={() => setActiveTab('games')}
                      className="px-6 py-3 bg-neon-blue text-cyber-dark font-bold rounded-xl hover:scale-105 transition-transform hover:shadow-[0_0_20px_rgba(0,243,255,0.4)]"
                    >
                      Start Playing
                    </button>
                  </div>
                  <div className="absolute right-[-10%] top-[-10%] w-[50%] aspect-square bg-neon-blue/10 blur-[120px] rounded-full group-hover:bg-neon-purple/10 transition-colors"></div>
                </div>

                {/* Categories and Trending */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-display font-bold flex items-center gap-2">
                       <TrendingUp className="text-neon-purple" />
                       Trending Now
                    </h2>
                    <button onClick={() => setActiveTab('games')} className="text-sm text-neon-blue hover:underline">View All</button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {gamesData.slice(0, 4).map(game => (
                      <GameCard key={game.id} game={game} onClick={() => setSelectedGame(game)} />
                    ))}
                  </div>
                </div>
              </motion.section>
            )}

            {activeTab === 'games' && (
              <motion.section 
                key="games"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div className="flex flex-wrap gap-2">
                  <button className="px-4 py-2 rounded-lg bg-neon-blue text-cyber-dark text-sm font-bold">All Games</button>
                  {categories.map(cat => (
                    <button key={cat} className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm transition-colors border border-white/10 uppercase tracking-wider font-medium text-white/60 hover:text-white">
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-6">
                  {filteredGames.map(game => (
                    <GameCard key={game.id} game={game} onClick={() => setSelectedGame(game)} />
                  ))}
                </div>
              </motion.section>
            )}

            {activeTab === 'browser' && (
              <motion.section 
                key="browser"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col"
              >
                <div className="flex-1 bg-white rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
                  <div className="absolute top-0 left-0 right-0 h-10 bg-neutral-100 flex items-center px-4 gap-4 border-b border-neutral-200 z-10">
                     <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                     </div>
                     <div className="flex-1 bg-white h-7 rounded px-3 text-xs text-neutral-500 flex items-center gap-2 border border-neutral-200">
                        <Globe size={12} />
                        duckduckgo.com
                     </div>
                  </div>
                  <iframe 
                    src="https://duckduckgo.com/?q=games&ia=web" 
                    className="w-full h-full pt-10"
                    title="EB Browser"
                    allowFullScreen
                  />
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Game Overlay Modal */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-cyber-dark/95 backdrop-blur-xl flex flex-col"
          >
            <div className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setSelectedGame(null)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X />
                </button>
                <div>
                  <h3 className="text-xl font-display font-bold text-white">{selectedGame.title}</h3>
                  <p className="text-sm text-neon-blue uppercase tracking-widest">{selectedGame.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                  <Maximize2 size={20} />
                </button>
              </div>
            </div>
            <div className="flex-1 relative bg-black mx-6 mb-6 rounded-3xl overflow-hidden ring-1 ring-white/10">
              <iframe 
                src={selectedGame.url} 
                className="absolute inset-0 w-full h-full"
                title={selectedGame.title}
                allowFullScreen
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, expanded }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative ${
        active ? 'bg-neon-blue/10 text-neon-blue' : 'text-white/40 hover:bg-white/5 hover:text-white'
      }`}
    >
      <div className={`${active ? 'scale-110' : 'group-hover:scale-110'} transition-transform`}>
        {icon}
      </div>
      {expanded && <span className="font-semibold">{label}</span>}
      {active && (
        <motion.div 
          layoutId="active-indicator"
          className="absolute left-0 w-1 h-6 bg-neon-blue rounded-r-full"
        />
      )}
    </button>
  );
}

function GameCard({ game, onClick }) {
  return (
    <motion.div 
      whileHover={{ y: -5, scale: 1.02 }}
      className="group cursor-pointer relative"
      onClick={onClick}
    >
      <div className="aspect-square bg-cyber-gray rounded-2xl overflow-hidden border border-white/5 group-hover:border-neon-blue/50 transition-colors relative">
        <img 
          src={game.thumbnail} 
          alt={game.title} 
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
        <div className="absolute bottom-4 left-4 right-4 translate-y-2 group-hover:translate-y-0 transition-transform">
           <span className="text-[10px] font-bold text-neon-blue uppercase tracking-widest mb-1 block">{game.category}</span>
           <h4 className="font-display font-bold text-lg text-white group-hover:text-neon-blue transition-colors truncate">{game.title}</h4>
        </div>
      </div>
    </motion.div>
  );
}
