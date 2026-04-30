import { useState } from 'react'
import { Link } from 'react-router-dom'

const roles = ['Carer', 'Employer', 'Administrator']

export default function RegisterPage() {
  const [fields, setFields] = useState({ name: '', email: '', role: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  function validate(f) {
    const e = {}
    if (!f.name.trim()) e.name = 'Full name is required'
    if (!f.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Invalid email address'
    if (!f.role) e.role = 'Please select a role'
    if (!f.password) e.password = 'Password is required'
    else if (f.password.length < 8) e.password = 'Password must be at least 8 characters'
    if (!f.confirm) e.confirm = 'Please confirm your password'
    else if (f.confirm !== f.password) e.confirm = 'Passwords do not match'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate(fields)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setStatus('submitting')
    await new Promise(r => setTimeout(r, 800))
    setStatus('success')
  }

  if (status === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">You're registered!</h1>
          <p className="text-gray-500 mb-8">Welcome to CareAble, {fields.name}. Check your email to verify your account.</p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold px-8 py-3.5 rounded-xl shadow-md"
          >
            Sign In Now
          </Link>
        </div>
      </div>
    )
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
        <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
          Already have an account? <span className="text-indigo-600 font-semibold">Login</span>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Create your account</h1>
            <p className="text-gray-500">Join CareAble and transform the way you deliver care</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Full name */}
              <div>
                <label htmlFor="reg-name" className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                <input
                  id="reg-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={fields.name}
                  onChange={e => setFields(p => ({ ...p, name: e.target.value }))}
                  placeholder="Your full name"
                  className={`w-full px-4 py-3 text-sm border rounded-xl focus:outline-none focus:ring-2 transition-colors ${
                    errors.name ? 'border-red-300 focus:ring-red-200 bg-red-50' : 'border-gray-200 focus:ring-indigo-200 focus:border-indigo-400 bg-gray-50'
                  }`}
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="reg-email" className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <input
                  id="reg-email"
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

              {/* Role */}
              <div>
                <label htmlFor="reg-role" className="block text-sm font-medium text-gray-700 mb-1.5">I am a…</label>
                <select
                  id="reg-role"
                  name="role"
                  value={fields.role}
                  onChange={e => setFields(p => ({ ...p, role: e.target.value }))}
                  className={`w-full px-4 py-3 text-sm border rounded-xl focus:outline-none focus:ring-2 transition-colors ${
                    errors.role ? 'border-red-300 focus:ring-red-200 bg-red-50' : 'border-gray-200 focus:ring-indigo-200 focus:border-indigo-400 bg-gray-50'
                  }`}
                >
                  <option value="">Select your role</option>
                  {roles.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
                {errors.role && <p className="mt-1.5 text-xs text-red-600">{errors.role}</p>}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="reg-password" className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                <input
                  id="reg-password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  value={fields.password}
                  onChange={e => setFields(p => ({ ...p, password: e.target.value }))}
                  placeholder="Min. 8 characters"
                  className={`w-full px-4 py-3 text-sm border rounded-xl focus:outline-none focus:ring-2 transition-colors ${
                    errors.password ? 'border-red-300 focus:ring-red-200 bg-red-50' : 'border-gray-200 focus:ring-indigo-200 focus:border-indigo-400 bg-gray-50'
                  }`}
                />
                {errors.password && <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>}
              </div>

              {/* Confirm password */}
              <div>
                <label htmlFor="reg-confirm" className="block text-sm font-medium text-gray-700 mb-1.5">Confirm Password</label>
                <input
                  id="reg-confirm"
                  name="confirm"
                  type="password"
                  autoComplete="new-password"
                  value={fields.confirm}
                  onChange={e => setFields(p => ({ ...p, confirm: e.target.value }))}
                  placeholder="Repeat your password"
                  className={`w-full px-4 py-3 text-sm border rounded-xl focus:outline-none focus:ring-2 transition-colors ${
                    errors.confirm ? 'border-red-300 focus:ring-red-200 bg-red-50' : 'border-gray-200 focus:ring-indigo-200 focus:border-indigo-400 bg-gray-50'
                  }`}
                />
                {errors.confirm && <p className="mt-1.5 text-xs text-red-600">{errors.confirm}</p>}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-all shadow-md"
              >
                {status === 'submitting' ? 'Creating account…' : 'Create Account'}
              </button>

              <p className="text-center text-xs text-gray-400">
                By registering you agree to our{' '}
                <a href="#terms" className="text-indigo-600 hover:underline">Terms of Service</a>
                {' '}and{' '}
                <a href="#privacy" className="text-indigo-600 hover:underline">Privacy Policy</a>
              </p>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              Already have an account?{' '}
              <Link to="/login" className="text-indigo-600 font-semibold hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
