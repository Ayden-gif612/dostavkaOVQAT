import { useState } from 'react'
import { getUsers, saveUsers, saveSession, generateToken } from '../App'
import HexIcon from '../components/HexIcon'

export default function Login({ onLogin, goToRegister }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    function handleSubmit(e) {
        e.preventDefault()
        setError('')

        const users = getUsers()
        const user = users.find(u => u.email === email && u.password === password)

        if (!user) return setError('Email ou senha incorretos.')

        setLoading(true)
        setTimeout(() => {
            const token = generateToken(email)
            user.token = token
            saveUsers(users)

            const session = { user, token }
            saveSession(session)
            onLogin(session)
            setLoading(false)
        }, 600)
    }

    return (
        <div className="min-h-screen bg-[#000A12] flex items-center justify-between px-20 max-md:flex-col max-md:justify-center max-md:gap-10 max-md:px-6 max-md:py-10">

            
            <div className="fade-left flex flex-col gap-3">
                <div className="flex items-center gap-3">
                    <HexIcon />
                    <span className="text-4xl font-bold tracking-tight text-[#fff]">food explorer</span>
                </div>
                <p className="text-[#576574] text-sm tracking-widest font-light ml-1">
                    sua jornada gastronômica
                </p>
            </div>

            <div className="fade-up bg-[#1A2332] rounded-2xl p-14 w-[420px] border border-white/5 shadow-2xl max-md:w-full max-md:p-8">
                <h1 className="text-3xl font-medium text-center mb-10 text-[#fff]">Faça seu login</h1>

                <form onSubmit={handleSubmit} className="flex flex-col gap-10">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm text-[#C8D6DF]">Email</label>
                        <input
                            className="food-input px-4 py-3 text-white bg-[#0D1D25] rounded-lg outline-none focus:ring-2 focus:ring-[#FFFFFF] transition"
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
                           className="food-input px-4 py-3 text-white bg-[#0D1D25] rounded-lg outline-none focus:ring-2 focus:ring-[#FFFFFF] transition"
                            type="password"
                            placeholder="Sua senha"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <p className="text-red-400 text-sm text-center bg-red-500/10 rounded-lg py-2 px-4">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-[#C0392B] hover:bg-[#E53935] active:scale-[0.98] text-white font-medium rounded-lg transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>

                <button onClick={goToRegister} className="block w-full text-center mt-6 text-[#C8D6DF] text-sm hover:text-white transition-colors">
                    Criar uma conta
                </button>
            </div>
        </div>
    )
}