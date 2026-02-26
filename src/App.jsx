import { useState, useEffect } from 'react'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'
import Dish from './pages/Dish.jsx'
import Cart from './pages/Cart.jsx'
import AddDish from './pages/AddDish.jsx'
import EditDish from './pages/EditDish.jsx'

export function getUsers() {
  return JSON.parse(localStorage.getItem('fe_users') || '[]')
}
export function saveUsers(users) {
  localStorage.setItem('fe_users', JSON.stringify(users))
}
export function getSession() {
  return JSON.parse(localStorage.getItem('fe_session') || 'null')
}
export function saveSession(data) {
  localStorage.setItem('fe_session', JSON.stringify(data))
}
export function clearSession() {
  localStorage.removeItem('fe_session')
}
export function generateToken(email) {
  const base = btoa(email + ':' + Date.now())
  return 'fe_' + base.replace(/=/g, '').substring(0, 32)
}
export function getCustomDishes() {
  return JSON.parse(localStorage.getItem('fe_custom_dishes') || '[]')
}
export function saveCustomDishes(dishes) {
  localStorage.setItem('fe_custom_dishes', JSON.stringify(dishes))
}

export default function App() {
  const [page, setPage]                 = useState('register')
  const [session, setSession]           = useState(null)
  const [selectedDish, setSelectedDish] = useState(null)
  const [cart, setCart]                 = useState([])
  const [favorites, setFavorites]       = useState([])
  const [customDishes, setCustomDishes] = useState(getCustomDishes())

  useEffect(() => {
    const saved = getSession()
    if (saved) { setSession(saved); setPage('home') }
  }, [])

  // ── Корзина ──────────────────────────────────────────
  function addToCart(dish, qty) {
    setCart(prev => {
      const existing = prev.find(i => i.dish.id === dish.id)
      if (existing) return prev.map(i => i.dish.id === dish.id ? { ...i, qty: i.qty + qty } : i)
      return [...prev, { dish, qty }]
    })
  }
  function removeFromCart(dishId) {
    setCart(prev => prev.filter(i => i.dish.id !== dishId))
  }
  function updateCartQty(dishId, qty) {
    if (qty < 1) return removeFromCart(dishId)
    setCart(prev => prev.map(i => i.dish.id === dishId ? { ...i, qty } : i))
  }
  function clearCart() { setCart([]) }

  // ── Избранное ────────────────────────────────────────
  function toggleFavorite(id) {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])
  }

  // ── Блюда (кастомные) ────────────────────────────────
  function handleAddDish(dish) {
    const newDish = { ...dish, id: Date.now() }
    const updated = [...customDishes, newDish]
    setCustomDishes(updated)
    saveCustomDishes(updated)
    setPage('home')
  }
  function handleEditDish(updated) {
    const list = customDishes.map(d => d.id === updated.id ? updated : d)
    setCustomDishes(list)
    saveCustomDishes(list)
    setPage('home')
  }
  function handleDeleteDish(id) {
    const list = customDishes.filter(d => d.id !== id)
    setCustomDishes(list)
    saveCustomDishes(list)
    setPage('home')
  }

  // ── Навигация ────────────────────────────────────────
  function handleLogin(sess) { setSession(sess); setPage('home') }
  function handleLogout() { clearSession(); setSession(null); setPage('login') }
  function openDish(dish) { setSelectedDish(dish); setPage('dish') }
  function goHome() { setPage('home'); setSelectedDish(null) }
  function goCart() { setPage('cart') }

  const isAdmin = session?.user?.isAdmin === true
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)
  const sharedProps = { session, onLogout: handleLogout, onHome: goHome, onGoCart: goCart, cartCount, isAdmin }

  if (page === 'home' && session)
    return <Home {...sharedProps} onOpenDish={openDish} onAddToCart={addToCart} favorites={favorites} onToggleFavorite={toggleFavorite} customDishes={customDishes} onEditDish={(dish) => { setSelectedDish(dish); setPage('edit') }} onDeleteDish={handleDeleteDish} onGoAdd={() => setPage('add')} />

  if (page === 'dish' && selectedDish)
    return <Dish {...sharedProps} dish={selectedDish} onAddToCart={addToCart} favorites={favorites} onToggleFavorite={toggleFavorite} onEditDish={() => { setPage('edit') }} />

  if (page === 'cart' && session)
    return <Cart {...sharedProps} cart={cart} onRemove={removeFromCart} onUpdateQty={updateCartQty} onClearCart={clearCart} />

  if (page === 'add' && session && isAdmin)
    return <AddDish {...sharedProps} onSave={handleAddDish} />

  if (page === 'edit' && selectedDish)
    return <EditDish {...sharedProps} dish={selectedDish} onSave={handleEditDish} onDelete={handleDeleteDish} />

  if (page === 'login')
    return <Login onLogin={handleLogin} goToRegister={() => setPage('register')} />

  return <Register onLogin={handleLogin} goToLogin={() => setPage('login')} />
} 