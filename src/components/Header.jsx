import HexIcon from './HexIcon'

export default function Header({ session, onLogout, onHome, search, setSearch }) {
  const initials = session?.user?.name
    ?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'

  return (
    <header className="bg-[#192227] px-5 py-3 flex items-center gap-3">
      <button onClick={onHome} className="flex items-center gap-2 flex-shrink-0">
        <HexIcon />
        <span className="text-sm font-bold text-white whitespace-nowrap hidden sm:block">
          food explorer
        </span>
      </button>

      <div className="flex-1 mx-2">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#576574]"
            width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Busque por pratos ou ingredientes"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#0D1117] border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-[#4A5568] outline-none focus:border-white/30 transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <button className="flex items-center gap-1.5 bg-[#C0392B] hover:bg-[#E53935] transition-colors text-white text-xs font-semibold px-3 py-2 rounded-lg whitespace-nowrap">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          Pedidos (0)
        </button>

        <button
          onClick={onLogout}
          title="Sair"
          className="w-8 h-8 rounded-full bg-[#065E7C] flex items-center justify-center text-xs font-bold text-white hover:opacity-80 transition-opacity border border-white/20"
        >
          {initials}
        </button>
      </div>
    </header>
  )
}