import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createValidator, emailPattern } from '../utils/validation'

const loginValidator = createValidator([
  {
    name: 'email',
    label: 'Email',
    required: true,
    pattern: {
      value: emailPattern,
      message: 'Enter a valid email address',
    },
  },
  {
    name: 'password',
    label: 'Password',
    required: true,
    minLength: { value: 6, message: 'Password must be at least 6 characters' },
  },
])

function Login() {
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const navigate = useNavigate()
  const redirectDelay = 800

  const updateField = (field, value) =>
    setLoginForm((prev) => ({ ...prev, [field]: value }))

  const handleLoginSubmit = (event) => {
    event.preventDefault()
    const newErrors = loginValidator(loginForm)
    setErrors(newErrors)
    if (Object.keys(newErrors).length) {
      setStatus('')
      return
    }
    setStatus('Logged in! Redirecting you to the home page...')
    setTimeout(() => navigate('/home'), redirectDelay)
  }

  return (
    <main className="mx-auto flex max-w-4xl flex-1 flex-col justify-center px-6 py-16">
        <div
        className="rounded-[3rem] border border-white/50 p-8 lg:p-12"
          style={{
            backgroundImage:
            'linear-gradient(180deg, rgba(0,0,0,0.100), rgba(0,0,0,0.100)), url(https://images.unsplash.com/photo-1519677100203-a0e668c92439)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
        <div className="glass-panel bg-black/10 p-0 shadow-none">
            <div className="flex flex-col items-center gap-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                <span className="text-3xl">👤</span>
              </div>
              <p className="text-3xl font-semibold">Login</p>
              <p className="text-sm text-white/70">Access your event dashboard</p>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleLoginSubmit}>
              <div>
                <label className="text-sm font-medium text-white/80">
                  User Email ID
                </label>
                <input
                  className="pill-field mt-2"
                  type="email"
                  value={loginForm.email}
                onChange={(event) => updateField('email', event.target.value)}
                />
              {errors.email && (
                <p className="mt-1 text-xs text-red-300">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-white/80">
                  Password
                </label>
                <input
                  className="pill-field mt-2"
                  type="password"
                  value={loginForm.password}
                  onChange={(event) =>
                  updateField('password', event.target.value)
                  }
                />
              {errors.password && (
                <p className="mt-1 text-xs text-red-300">{errors.password}</p>
                )}
              </div>

            <div className="flex justify-between text-sm text-white/70">
                <button
                  type="button"
                className="underline"
                  onClick={() =>
                  setStatus('We sent you password reset instructions via email.')
                  }
                >
                  Forgot Password?
                </button>
              <Link to="/signin" className="underline">
                Need an account? Sign in
              </Link>
            </div>

            <div className="pt-2 border-t border-white/10">
              <Link
                to="/admin/login"
                className="block text-center text-sm text-white/70 hover:text-white underline transition"
              >
                Admin Login
              </Link>
              </div>

              <button type="submit" className="primary-btn w-full">
                Login
              </button>

            {status && (
              <p className="text-center text-sm text-emerald-300">{status}</p>
              )}
            </form>
        </div>
      </div>
    </main>
  )
}

export default Login
