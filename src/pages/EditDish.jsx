import { useState } from 'react'
import Header from '../components/Header'
import { categories } from '../data/dishes.jsx'

const EMOJIS = ['🍕','🍝','🥗','🍜','🍣','🥩','🍗','🥪','🫕','🍱','🍛','🥘','🫔','🌮','🍔','🍟','🌯','🥙','🧆','🥚','🍳','🥞','🧇','🥓','🍤','🦐','🦑','🐙','🦞','🦀','🍰','🎂','🧁','🍩','🍪','🍫','🍬','🍭','🍮','🍯','🍧','🍨','🍦','🫐','🍓','🍒','🍑','🥭','🍍','🥥','🍇','🍉','🍊','🍋','🍌','🍎','🍏','🍐','☕','🧃','🥤','🧋','🍵','🫖','🍶','🍺','🥛','🧉']

export default function EditDish({ dish, session, onLogout, onHome, onGoCart, cartCount, isAdmin, onSave, onDelete }) {
  const [name, setName]         = useState(dish.name)
  const [category, setCategory] = useState(dish.category)
  const [price, setPrice]       = useState(String(dish.price))
  const [description, setDesc]  = useState(dish.description)
  const [tags, setTags]         = useState(dish.tags || [])
  const [tagInput, setTagInput] = useState('')
  const [emoji, setEmoji]       = useState(dish.emoji)
  const [showEmoji, setShowEmoji] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  function addTag(e) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      const t = tagInput.trim()
      if (t && !tags.includes(t)) setTags([...tags, t])
      setTagInput('')
    }
  }
  function removeTag(t) { setTags(tags.filter(x => x !== t)) }

  function handleSubmit(e) {
    e.preventDefault()
    onSave({ ...dish, name, category, price: parseFloat(price), description, tags, emoji })
  }

  return (
    <div className="min-h-screen bg-[#000A12] text-white">
      <Header session={session} onLogout={onLogout} onHome={onHome} onGoCart={onGoCart} cartCount={cartCount} isAdmin={isAdmin} />

      <main className="max-w-3xl mx-auto px-6 py-10">
        <button onClick={onHome} className="flex items-center gap-2 text-[#C8D6DF] hover:text-white transition-colors mb-8 text-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M5 12l7 7M5 12l7-7"/></svg>
          voltar
        </button>

        <h1 className="text-3xl font-bold mb-10">Editar prato</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

          {/* Emoji + Nome + Categoria */}
          <div className="flex gap-4 items-end">
            <div className="flex flex-col gap-2 flex-shrink-0">
              <label className="text-sm text-[#C8D6DF]">Imagem</label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowEmoji(!showEmoji)}
                  className="w-32 h-32 rounded-2xl bg-[#1A2332] border border-white/10 flex items-center justify-center text-5xl hover:border-white/30 transition-colors"
                >
                  {emoji}
                </button>
                {showEmoji && (
                  <div className="absolute top-36 left-0 z-50 bg-[#1A2332] border border-white/10 rounded-2xl p-3 w-72 max-h-48 overflow-y-auto grid grid-cols-8 gap-1 shadow-2xl">
                    {EMOJIS.map(em => (
                      <button key={em} type="button" onClick={() => { setEmoji(em); setShowEmoji(false) }}
                        className="text-2xl hover:bg-white/10 rounded-lg p-1 transition-colors">
                        {em}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-4 flex-1">
              <div className="flex flex-col gap-2">
                <label className="text-sm text-[#C8D6DF]">Nome</label>
                <input
                  className="bg-[#1A2332] border border-white/10 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-white/30 transition-colors"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />
              </div>
              <div className="flex gap-4">
                <div className="flex flex-col gap-2 flex-1">
                  <label className="text-sm text-[#C8D6DF]">Categoria</label>
                  <select
                    className="bg-[#1A2332] border border-white/10 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-white/30 transition-colors"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                  >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-2 w-36">
                  <label className="text-sm text-[#C8D6DF]">Preço</label>
                  <input
                    className="bg-[#1A2332] border border-white/10 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-white/30 transition-colors"
                    value={price}
                    onChange={e => setPrice(e.target.value.replace(',', '.'))}
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Ingredientes */}
          <div className="flex flex-col gap-2">
            <label className="text-sm text-[#C8D6DF]">Ingredientes</label>
            <div className="bg-[#1A2332] border border-white/10 rounded-lg px-4 py-3 flex flex-wrap gap-2 min-h-[50px]">
              {tags.map(t => (
                <span key={t} className="flex items-center gap-1 bg-[#0D1117] border border-white/10 text-xs px-3 py-1 rounded-full text-[#C8D6DF]">
                  {t}
                  <button type="button" onClick={() => removeTag(t)} className="text-[#576574] hover:text-red-400 ml-1 font-bold">×</button>
                </span>
              ))}
              <input
                className="bg-transparent outline-none text-sm text-white placeholder-[#4A5568] flex-1 min-w-[100px]"
                placeholder="Adicionar ingrediente (Enter)"
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={addTag}
              />
            </div>
          </div>

          {/* Descrição */}
          <div className="flex flex-col gap-2">
            <label className="text-sm text-[#C8D6DF]">Descrição</label>
            <textarea
              className="bg-[#1A2332] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-[#4A5568] outline-none focus:border-white/30 transition-colors resize-none"
              rows={5}
              value={description}
              onChange={e => setDesc(e.target.value)}
            />
          </div>

          <div className="flex justify-between items-center mt-2">
            {/* Удалить */}
            {!confirmDelete ? (
              <button type="button" onClick={() => setConfirmDelete(true)}
                className="text-sm text-[#576574] hover:text-red-400 transition-colors underline">
                Excluir prato
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <span className="text-sm text-red-400">Tem certeza?</span>
                <button type="button" onClick={() => onDelete(dish.id)}
                  className="text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg transition-colors">
                  Sim, excluir
                </button>
                <button type="button" onClick={() => setConfirmDelete(false)}
                  className="text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg transition-colors">
                  Cancelar
                </button>
              </div>
            )}

            <div className="flex gap-4">
              <button type="button" onClick={onHome} className="px-8 py-3 bg-transparent border border-white/20 hover:border-white/40 text-white rounded-lg text-sm transition-colors">
                Cancelar
              </button>
              <button type="submit" className="px-8 py-3 bg-[#C0392B] hover:bg-[#E53935] text-white font-medium rounded-lg text-sm transition-colors active:scale-95">
                Salvar alterações
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  )
}