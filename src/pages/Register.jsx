import { useState } from 'react'
import { getUsers, saveUsers, saveSession, generateToken } from '../App'
import HexIcon from '../components/HexIcon'

export default function Register({ onLogin, goToLogin }) {
  const [name, setName]       = useState('')
  const [email, setEmail]     = useState('')
  const [password, setPassword] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (password.length < 6) return setError('Senha deve ter no mínimo 6 caracteres.')
    const users = getUsers()
    if (users.find(u => u.email === email)) return setError('Este email já está cadastrado.')
    setLoading(true)
    setTimeout(() => {
      const token = generateToken(email)
      const newUser = { name, email, password, token, isAdmin, createdAt: new Date().toISOString() }
      users.push(newUser)
      saveUsers(users)
      const session = { user: newUser, token }
      saveSession(session)
      onLogin(session)
      setLoading(false)
    }, 800)
  }

  return (
    <div className="min-h-screen bg-[#000A12] flex items-center justify-between px-20 max-md:flex-col max-md:justify-center max-md:gap-10 max-md:px-6 max-md:py-10">

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <HexIcon />
          <span className="text-4xl font-bold tracking-tight text-white">food explorer</span>
        </div>
        <p className="text-[#576574] text-sm tracking-widest font-light ml-1">
          sua jornada gastronômica
        </p>
      </div>

      <div className="bg-[#1A2332] rounded-2xl p-14 w-[420px] border border-white/5 shadow-2xl max-md:w-full max-md:p-8">
        <h1 className="text-3xl font-medium text-center mb-10 text-white">Crie sua conta</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-[#C8D6DF]">Seu nome</label>
            <input
              className="bg-[#0D1D25] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-[#4A5568] outline-none focus:border-red-500/50 transition-colors"
              type="text"
              placeholder="Exemplo: Maria da Silva"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm text-[#C8D6DF]">Email</label>
            <input
              className="bg-[#0D1D25] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-[#4A5568] outline-none focus:border-red-500/50 transition-colors"
              type="email"
              placeholder="Exemplo: exemplo@exemplo.com.br"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm text-[#C8D6DF]">Senha</label>
            <input
              className="bg-[#0D1D25] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-[#4A5568] outline-none focus:border-red-500/50 transition-colors"
              type="password"
              placeholder="No mínimo 6 caracteres"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Галочка админ */}
          <div
            onClick={() => setIsAdmin(!isAdmin)}
            className="flex items-center gap-3 cursor-pointer select-none"
          >
            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors flex-shrink-0 ${isAdmin ? 'bg-[#C0392B] border-[#C0392B]' : 'border-white/30 bg-transparent'}`}>
              {isAdmin && (
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              )}
            </div>
            <span className="text-sm text-[#C8D6DF]">Sou administrador</span>
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center bg-red-500/10 rounded-lg py-2 px-4">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#C0392B] hover:bg-[#E53935] active:scale-[0.98] text-white font-medium rounded-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Criando conta...' : 'Criar conta'}
          </button>
        </form>

        <button
          onClick={goToLogin}
          className="block w-full text-center mt-6 text-[#C8D6DF] text-sm hover:text-white transition-colors"
        >
          Já tenho uma conta
        </button>
      </div>
    </div>
  )
}