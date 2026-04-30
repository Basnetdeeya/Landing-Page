import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function LoginPage() {
  const [fields, setFields] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  function validate(f) {
    const e = {}
    if (!f.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Invalid email address'
    if (!f.password) e.password = 'Password is required'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate(fields)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setStatus('submitting')
    await new Promise(r => setTimeout(r, 800))
    setStatus('idle')
    alert('Login simulation — integrate your auth provider here.')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col">
      {/* Nav */}
      <header className="py-5 px-4 sm:px-6 lg:px-8 flex items-center justify-between max-w-7xl mx-auto w-full">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-gray-900">Careable</span>
        </Link>
        <Link to="/register" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
          Don't have an account? <span className="text-indigo-600 font-semibold">Register</span>
        </Link>
      </header>

      {/* Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Welcome back</h1>
            <p className="text-gray-500">Sign in to your CareAble account</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Email */}
              <div>
                <label htmlFor="login-email" className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={fields.email}
                  onChange={e => setFields(p => ({ ...p, email: e.target.value }))}
                  placeholder="your@email.com"
                  className={`w-full px-4 py-3 text-sm border rounded-xl focus:outline-none focus:ring-2 transition-colors ${
                    errors.email ? 'border-red-300 focus:ring-red-200 bg-red-50' : 'border-gray-200 focus:ring-indigo-200 focus:border-indigo-400 bg-gray-50'
                  }`}
                />
                {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="login-password" className="block text-sm font-medium text-gray-700">Password</label>
                  <a href="#forgot" className="text-xs text-indigo-600 hover:underline">Forgot password?</a>
                </div>
                <input
                  id="login-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  value={fields.password}
                  onChange={e => setFields(p => ({ ...p, password: e.target.value }))}
                  placeholder="••••••••"
                  className={`w-full px-4 py-3 text-sm border rounded-xl focus:outline-none focus:ring-2 transition-colors ${
                    errors.password ? 'border-red-300 focus:ring-red-200 bg-red-50' : 'border-gray-200 focus:ring-indigo-200 focus:border-indigo-400 bg-gray-50'
                  }`}
                />
                {errors.password && <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-all shadow-md"
              >
                {status === 'submitting' ? 'Signing in…' : 'Sign In'}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              New to CareAble?{' '}
              <Link to="/register" className="text-indigo-600 font-semibold hover:underline">Create an account</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
