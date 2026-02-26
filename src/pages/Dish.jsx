import { useState } from 'react'
import Header from '../components/Header'
import { formatPrice } from '../data/dishes.jsx'

export default function Dish({ dish, session, onLogout, onHome, onGoCart, cartCount, isAdmin, onAddToCart, favorites, onToggleFavorite }) {
  const [qty, setQty]       = useState(1)
  const [search, setSearch] = useState('')
  const [added, setAdded]   = useState(false)
  const isFav = favorites.includes(dish.id)

  function handleAdd() {
    onAddToCart(dish, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="min-h-screen bg-[#000A12] text-white">
      <Header
        session={session}
        onLogout={onLogout}
        onHome={onHome}
        onGoCart={onGoCart}
        cartCount={cartCount}
        search={search}
        setSearch={setSearch}
      />

      <main className="max-w-4xl mx-auto px-6 py-10">
        {/* Назад */}
        <button
          onClick={onHome}
          className="flex items-center gap-2 text-[#C8D6DF] hover:text-white transition-colors mb-10 text-sm"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M5 12l7 7M5 12l7-7"/>
          </svg>
          voltar
        </button>

        <div className="flex flex-col md:flex-row gap-10 items-start">
          {/* Фото */}
          <div className="relative flex-shrink-0 mx-auto md:mx-0">
            <div
              className="w-52 h-52 md:w-64 md:h-64 rounded-full flex items-center justify-center"
              style={{ background: dish.color, fontSize: '100px' }}
            >
              {dish.emoji}
            </div>
            <button
              onClick={() => onToggleFavorite(dish.id)}
              className="absolute top-2 right-2 text-2xl transition-transform hover:scale-125 select-none"
            >
              {isFav ? '❤️' : '🤍'}
            </button>
          </div>

          {/* Инфо */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-4">{dish.name}</h1>
            <p className="text-[#C8D6DF] leading-relaxed mb-6 text-sm">{dish.description}</p>

            {/* Теги */}
            <div className="flex flex-wrap gap-2 mb-8">
              {dish.tags.map(tag => (
                <span
                  key={tag}
                  className="bg-[#1A2332] border border-white/10 text-sm px-4 py-1.5 rounded-full text-[#C8D6DF]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Цена меняется от количества */}
            <p className="text-[#E8D5B7] text-2xl font-bold mb-6">
              {formatPrice(dish.price * qty)}
            </p>

            {/* Количество + кнопка */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 bg-[#1A2332] border border-white/10 rounded-xl px-4 py-3">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="text-2xl text-white hover:text-[#E8D5B7] transition-colors w-7 text-center font-light"
                >−</button>
                <span className="text-base font-medium w-8 text-center">
                  {String(qty).padStart(2, '0')}
                </span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="text-2xl text-white hover:text-[#E8D5B7] transition-colors w-7 text-center font-light"
                >+</button>
              </div>

              <button
                onClick={handleAdd}
                className={`px-8 py-3 rounded-xl font-medium text-sm transition-all active:scale-95 ${
                  added ? 'bg-green-600 text-white' : 'bg-[#C0392B] hover:bg-[#E53935] text-white'
                }`}
              >
                {added ? '✓ Adicionado!' : `incluir · ${formatPrice(dish.price * qty)}`}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}