import { useState } from 'react'
import Header from '../components/Header'
import { formatPrice } from '../data/dishes.jsx'

export default function Cart({ session, onLogout, onHome, onGoCart, cartCount, cart, onRemove, onUpdateQty, onClearCart }) {
  const [search, setSearch]   = useState('')
  const [ordered, setOrdered] = useState(false)

  const total = cart.reduce((sum, i) => sum + i.dish.price * i.qty, 0)

  function handleOrder() {
    setOrdered(true)
    onClearCart()
    setTimeout(() => { setOrdered(false); onHome() }, 2500)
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

      <main className="max-w-2xl mx-auto px-6 py-10">
        <button onClick={onHome} className="flex items-center gap-2 text-[#C8D6DF] hover:text-white transition-colors mb-8 text-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M5 12l7 7M5 12l7-7"/>
          </svg>
          voltar
        </button>

        <h1 className="text-3xl font-bold mb-8">Meu pedido</h1>

        {/* Успешный заказ */}
        {ordered && (
          <div className="text-center py-16">
            <p className="text-6xl mb-4">🎉</p>
            <p className="text-2xl font-bold mb-2">Pedido realizado!</p>
            <p className="text-[#576574] text-sm">Redirecionando para o início...</p>
          </div>
        )}

        {/* Пустая корзина */}
        {!ordered && cart.length === 0 && (
          <div className="text-center py-16 text-[#576574]">
            <p className="text-6xl mb-4">🛒</p>
            <p className="text-lg mb-2">Seu carrinho está vazio</p>
            <p className="text-sm mb-6">Adicione pratos deliciosos ao seu pedido!</p>
            <button
              onClick={onHome}
              className="bg-[#C0392B] hover:bg-[#E53935] text-white font-medium px-6 py-3 rounded-xl transition-colors text-sm"
            >
              Ver cardápio
            </button>
          </div>
        )}

        {/* Список */}
        {!ordered && cart.length > 0 && (
          <>
            <div className="bg-[#1A2332] rounded-2xl border border-white/5 overflow-hidden mb-6">
              {cart.map((item, idx) => (
                <div
                  key={item.dish.id}
                  className={`flex items-center gap-4 px-5 py-4 ${idx < cart.length - 1 ? 'border-b border-white/5' : ''}`}
                >
                  {/* Эмодзи */}
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-3xl flex-shrink-0"
                    style={{ background: item.dish.color }}
                  >
                    {item.dish.emoji}
                  </div>

                  {/* Название + цена */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{item.dish.name}</p>
                    <p className="text-[#E8D5B7] text-xs mt-0.5">
                      {formatPrice(item.dish.price)} × {item.qty} = <span className="font-bold">{formatPrice(item.dish.price * item.qty)}</span>
                    </p>
                  </div>

                  {/* − qty + */}
                  <div className="flex items-center gap-1 bg-[#0D1117] rounded-lg px-2 py-1.5 flex-shrink-0">
                    <button
                      onClick={() => onUpdateQty(item.dish.id, item.qty - 1)}
                      className="text-white font-bold text-sm w-5 h-5 flex items-center justify-center hover:text-[#E8D5B7]"
                    >−</button>
                    <span className="text-xs font-medium w-6 text-center">
                      {String(item.qty).padStart(2, '0')}
                    </span>
                    <button
                      onClick={() => onUpdateQty(item.dish.id, item.qty + 1)}
                      className="text-white font-bold text-sm w-5 h-5 flex items-center justify-center hover:text-[#E8D5B7]"
                    >+</button>
                  </div>

                  {/* Удалить */}
                  <button
                    onClick={() => onRemove(item.dish.id)}
                    className="text-[#576574] hover:text-red-400 transition-colors flex-shrink-0 ml-1"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {/* Итог */}
            <div className="bg-[#1A2332] rounded-2xl border border-white/5 px-5 py-4 mb-6">
              <div className="flex items-center justify-between text-sm text-[#C8D6DF] mb-2">
                <span>Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'itens'})</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-[#C8D6DF] mb-3">
                <span>Entrega</span>
                <span className="text-green-400">Grátis</span>
              </div>
              <div className="border-t border-white/10 pt-3 flex items-center justify-between">
                <span className="font-bold text-base">Total</span>
                <span className="text-[#E8D5B7] font-bold text-xl">{formatPrice(total)}</span>
              </div>
            </div>

            {/* Кнопка заказа */}
            <button
              onClick={handleOrder}
              className="w-full bg-[#C0392B] hover:bg-[#E53935] text-white font-semibold py-4 rounded-xl transition-colors active:scale-[0.98] text-sm"
            >
              Confirmar pedido
            </button>

            <button
              onClick={onClearCart}
              className="w-full mt-3 text-[#576574] hover:text-red-400 transition-colors text-xs py-2"
            >
              Limpar carrinho
            </button>
          </>
        )}
      </main>
    </div>
  )
}