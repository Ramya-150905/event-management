import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Signup() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })

  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/home')
  }

  return (
    <div
      className="flex min-h-screen items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1470229538611-16ba8c7ffbd7?q=80&w=1600')",
      }}
    >
      {/* Glass Card */}
      <div className="w-[350px] rounded-[2.5rem] bg-black/40 p-8 backdrop-blur-md shadow-xl">
        <h1 className="text-center text-3xl font-semibold text-white">
          Sign in
        </h1>
        <p className="mb-6 text-center text-sm text-white/70">
          Create a New Account
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username */}
          <input
            type="text"
            name="name"
            placeholder="User Name"
            value={form.name}
            onChange={handleChange}
            className="w-full rounded-full bg-white/20 px-5 py-3 text-white placeholder-white/70 outline-none"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="User Email id"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-full bg-white/20 px-5 py-3 text-white placeholder-white/70 outline-none"
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full rounded-full bg-white/20 px-5 py-3 text-white placeholder-white/70 outline-none"
          />

          {/* Button */}
          <button
            type="submit"
            className="mt-4 w-full rounded-full bg-white py-3 text-lg font-semibold text-black hover:bg-gray-200 transition"
          >
            Sign in
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-white/70">
          Already have an account?{' '}
          <Link to="/login" className="underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signup
