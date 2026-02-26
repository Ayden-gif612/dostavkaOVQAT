import { useState } from 'react'
import Header from '../components/Header'
import { dishes, categories, formatPrice } from '../data/dishes.jsx'

function CategorySlider({ items, onOpenDish, onAddToCart, favorites, onToggleFavorite, isAdmin, onEditDish }) {
  const [start, setStart] = useState(0)
  const visible = 3
  const canPrev = start > 0
  const canNext = start + visible < items.length

  const [quantities, setQuantities] = useState({})

  function changeQty(id, delta) {
    setQuantities(prev => ({ ...prev, [id]: Math.max(1, (prev[id] || 1) + delta) }))
  }

  function handleAdd(dish) {
    const qty = quantities[dish.id] || 1
    onAddToCart(dish, qty)
    setQuantities(prev => ({ ...prev, [dish.id]: 1 }))
  }

  const shown = items.slice(start, start + visible)

  return (
    <div className="relative">
      {canPrev && (
        <button
          onClick={() => setStart(s => s - 1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 z-10 w-8 h-8 bg-[#192227] border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#1A2332] transition-colors text-xl font-light shadow-lg"
        >‹</button>
      )}

      <div className="flex gap-5 px-6">
        {shown.map(dish => {
          const qty = quantities[dish.id] || 1
          const isFav = favorites.includes(dish.id)
          return (
            <div
              key={dish.id}
              className="flex-1 min-w-0 bg-[#1A2332] rounded-2xl flex flex-col items-center text-center pt-8 pb-5 px-4 border border-white/5 hover:border-white/15 transition-all relative"
            >
              <button
                onClick={() => onToggleFavorite(dish.id)}
                className="absolute top-3 right-3 text-lg transition-transform hover:scale-125 select-none"
              >
                {isFav ? '❤️' : '🤍'}
              </button>

              {isAdmin && dish.isCustom && (
                <button
                  onClick={() => onEditDish(dish)}
                  className="absolute top-3 left-3 text-xs bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded-lg transition-colors"
                >✏️</button>
              )}

              <button
                onClick={() => onOpenDish(dish)}
                className="w-28 h-28 rounded-full flex items-center justify-center text-6xl mb-4 flex-shrink-0 transition-transform hover:scale-110"
                style={{ background: dish.color }}
              >
                {dish.emoji}
              </button>

              <button
                onClick={() => onOpenDish(dish)}
                className="text-sm font-semibold hover:text-[#E8D5B7] transition-colors mb-2 leading-snug"
              >
                {dish.name} &gt;
              </button>

              <p className="text-[#576574] text-xs leading-relaxed mb-3 line-clamp-2 px-1">
                {dish.description}
              </p>

              <p className="text-[#E8D5B7] font-semibold text-base mb-4">
                {formatPrice(dish.price * qty)}
              </p>

              <div className="flex items-center gap-2 w-full">
                <div className="flex items-center gap-1 bg-[#0D1117] rounded-lg px-2 py-2 flex-shrink-0">
                  <button
                    onClick={() => changeQty(dish.id, -1)}
                    className="text-white font-bold text-sm w-5 h-5 flex items-center justify-center hover:text-[#E8D5B7] transition-colors"
                  >−</button>
                  <span className="text-xs font-medium w-6 text-center select-none">
                    {String(qty).padStart(2, '0')}
                  </span>
                  <button
                    onClick={() => changeQty(dish.id, +1)}
                    className="text-white font-bold text-sm w-5 h-5 flex items-center justify-center hover:text-[#E8D5B7] transition-colors"
                  >+</button>
                </div>
                <button
                  onClick={() => handleAdd(dish)}
                  className="flex-1 bg-[#C0392B] hover:bg-[#E53935] text-white text-xs font-semibold py-2.5 rounded-lg transition-colors active:scale-95"
                >
                  incluir
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {canNext && (
        <button
          onClick={() => setStart(s => s + 1)}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 z-10 w-8 h-8 bg-[#192227] border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#1A2332] transition-colors text-xl font-light shadow-lg"
        >›</button>
      )}
    </div>
  )
}

export default function Home({ session, onLogout, onHome, onGoCart, cartCount, isAdmin, onOpenDish, onAddToCart, favorites, onToggleFavorite, customDishes, onEditDish, onDeleteDish, onGoAdd }) {
  const [search, setSearch] = useState('')
  const [toast, setToast]   = useState(null)

  function handleAddToCart(dish, qty) {
    onAddToCart(dish, qty)
    setToast(`${dish.name} adicionado!`)
    setTimeout(() => setToast(null), 2000)
  }

  const allDishes = [...dishes, ...(customDishes || []).map(d => ({ ...d, isCustom: true }))]

  const filtered = allDishes.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="min-h-screen bg-[#000A12] text-white">
      <Header
        session={session}
        onLogout={onLogout}
        onHome={() => { onHome(); setSearch('') }}
        onGoCart={onGoCart}
        cartCount={cartCount}
        search={search}
        setSearch={setSearch}
      />

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1A2332] border border-white/10 text-white text-sm px-5 py-3 rounded-xl shadow-2xl">
          ✅ {toast}
        </div>
      )}

      {isAdmin && (
        <div className="flex justify-end px-6 mt-4">
          <button
            onClick={onGoAdd}
            className="flex items-center gap-2 bg-[#C0392B] hover:bg-[#E53935] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            + Adicionar prato
          </button>
        </div>
      )}

      {!search && (
        <div
          className="mx-5 mt-5 mb-10 rounded-2xl overflow-hidden relative flex items-center justify-between"
          style={{ minHeight: '260px', background: 'linear-gradient(135deg, #0b2a2e 0%, #0d1f23 50%, #1c0e0e 100%)' }}
        >
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(0,80,80,0.35) 0%, transparent 60%)' }}
          />
          <div className="relative z-10 pl-10 flex-shrink-0 select-none"
            style={{ fontSize: '160px', lineHeight: 1, filter: 'drop-shadow(0 10px 40px rgba(255,100,0,0.35))' }}>
            🍩
          </div>
          <div className="relative z-10 pr-14 text-right flex-1">
            <h1 className="text-4xl font-bold mb-3 leading-tight">Sabores iniguláveis</h1>
            <p className="text-[#9EB3B8] text-sm leading-relaxed">
              Sinta o cuidado do preparo com<br />ingredientes selecionados.
            </p>
          </div>
        </div>
      )}

      <main className="pb-16">
        {categories.map(cat => {
          const items = filtered.filter(d => d.category === cat)
          if (items.length === 0) return null
          return (
            <section key={cat} className="mb-12">
              <h2 className="text-2xl font-medium px-6 mb-6">{cat}</h2>
              <CategorySlider
                items={items}
                onOpenDish={onOpenDish}
                onAddToCart={handleAddToCart}
                favorites={favorites}
                onToggleFavorite={onToggleFavorite}
                isAdmin={isAdmin}
                onEditDish={onEditDish}
              />
            </section>
          )
        })}

        {filtered.length === 0 && (
          <div className="text-center py-24 text-[#576574]">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-lg">Nenhum prato encontrado para</p>
            <p className="text-white mt-1 font-medium">"{search}"</p>
          </div>
        )}
      </main>

      <footer className="border-t border-white/5 px-6 py-5 flex items-center justify-between text-[#576574] text-xs">
        <div className="flex items-center gap-2">
          <span>🍽</span>
          <span className="font-medium">food explorer</span>
        </div>
        <p>© 2024 - Todos os direitos reservados</p>
      </footer>
    </div>
  )
}