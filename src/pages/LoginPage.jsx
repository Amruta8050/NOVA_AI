import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

// ── Sparkle / 4-pointed star icon ────────────────────────────────────────────
function SparkleIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      {/* 4-pointed star */}
      <path
        d="M14 2 L15.8 11.2 L24 14 L15.8 16.8 L14 26 L12.2 16.8 L4 14 L12.2 11.2 Z"
        fill="white"
        opacity="0.95"
      />
      {/* small dots around */}
      <circle cx="5" cy="5" r="1.5" fill="white" opacity="0.7" />
      <circle cx="23" cy="6" r="1" fill="white" opacity="0.5" />
      <circle cx="7" cy="22" r="1" fill="white" opacity="0.5" />
    </svg>
  )
}

// ── Google G logo ─────────────────────────────────────────────────────────────
function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  )
}

// ── Animated particle network canvas ─────────────────────────────────────────
function ParticleNetwork() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let animId
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Particles
    const COUNT = 90
    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 2.2 + 0.8,
      opacity: Math.random() * 0.6 + 0.2,
    }))

    const LINK_DIST = 140

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update & draw particles
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        // Mix white/blue/purple dots
        const hue = Math.random() > 0.5 ? '210, 180, 255' : '180, 200, 255'
        ctx.fillStyle = `rgba(${hue}, ${p.opacity})`
        ctx.fill()
      }

      // Draw connecting lines
      for (let i = 0; i < COUNT; i++) {
        for (let j = i + 1; j < COUNT; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.35
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            // Purple-to-blue gradient lines
            const grad = ctx.createLinearGradient(
              particles[i].x, particles[i].y,
              particles[j].x, particles[j].y
            )
            grad.addColorStop(0, `rgba(160, 100, 255, ${alpha})`)
            grad.addColorStop(1, `rgba(80, 140, 255, ${alpha})`)
            ctx.strokeStyle = grad
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      // Glowing nebula blobs
      const drawBlob = (x, y, r, color) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r)
        g.addColorStop(0, color)
        g.addColorStop(1, 'transparent')
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fillStyle = g
        ctx.fill()
      }

      drawBlob(canvas.width * 0.18, canvas.height * 0.55, 320, 'rgba(130, 60, 220, 0.13)')
      drawBlob(canvas.width * 0.12, canvas.height * 0.35, 200, 'rgba(100, 60, 200, 0.10)')
      drawBlob(canvas.width * 0.88, canvas.height * 0.25, 260, 'rgba(60, 100, 255, 0.09)')
      drawBlob(canvas.width * 0.80, canvas.height * 0.70, 180, 'rgba(80, 60, 220, 0.08)')

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  )
}

// ── Main Login Page ───────────────────────────────────────────────────────────
export default function LoginPage() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [error, setError] = useState('')
  const { login, register } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!email.includes('@')) { setError('Enter a valid email address.'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return }
    if (mode === 'signup' && !name.trim()) { setError('Please enter your full name.'); return }
    setSubmitting(true)
    try {
      if (mode === 'signup') {
        await register(name.trim(), email, password)
      } else {
        await login(email, password)
      }
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Authentication failed')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleGoogleSignIn() {
    setGoogleLoading(true)
    setError('')
    try {
      await login('nova.user@gmail.com', 'google-oauth-mock')
      navigate('/dashboard')
    } catch {
      setError('Google sign-in unavailable in demo mode.')
    } finally {
      setGoogleLoading(false)
    }
  }

  return (
    <div
      className="relative min-h-screen overflow-hidden flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #04020e 0%, #08041a 30%, #0a0525 60%, #060215 100%)' }}
    >
      {/* Particle Network Background */}
      <ParticleNetwork />

      {/* Centered Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        {/* Floating icon above card */}
        <div className="flex justify-center" style={{ marginBottom: '-28px', position: 'relative', zIndex: 20 }}>
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center justify-center"
            style={{
              width: 60,
              height: 60,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #6d28d9 0%, #4f46e5 100%)',
              border: '2px solid rgba(167,139,250,0.5)',
              boxShadow: '0 0 30px rgba(109,40,217,0.7), 0 0 60px rgba(109,40,217,0.3)',
            }}
          >
            <SparkleIcon size={26} />
          </motion.div>
        </div>

        {/* Card */}
        <div
          style={{
            background: 'linear-gradient(160deg, rgba(22, 14, 52, 0.97) 0%, rgba(14, 9, 36, 0.99) 100%)',
            border: '1px solid rgba(139, 92, 246, 0.35)',
            borderRadius: '20px',
            boxShadow:
              '0 0 0 1px rgba(139,92,246,0.12), 0 0 40px rgba(109,40,217,0.25), 0 30px 80px rgba(0,0,0,0.6)',
            backdropFilter: 'blur(24px)',
            padding: '48px 40px 36px',
          }}
        >
          {/* Header */}
          <div className="text-center" style={{ marginBottom: '28px' }}>
            <h1
              style={{
                fontSize: '26px',
                fontWeight: 700,
                color: '#ffffff',
                margin: 0,
                letterSpacing: '-0.3px',
              }}
            >
              {mode === 'login' ? 'Welcome back!' : 'Create Account'}
            </h1>
            <p
              style={{
                marginTop: '8px',
                fontSize: '13.5px',
                color: '#8b92a5',
                margin: '8px 0 0',
              }}
            >
              {mode === 'login'
                ? 'Sign in to continue to your dashboard'
                : 'Start building with role-based AI avatars'}
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Name (signup only) */}
            <AnimatePresence>
              {mode === 'signup' && (
                <motion.div
                  key="name-field"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{ overflow: 'hidden' }}
                >
                  <label style={labelStyle}>Full Name</label>
                  <div style={{ position: 'relative' }}>
                    <svg style={iconStyle} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                    </svg>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = 'rgba(139,92,246,0.7)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(139,92,246,0.25)')}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Email */}
            <div>
              <label style={labelStyle}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={iconStyle} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(139,92,246,0.7)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(139,92,246,0.25)')}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={labelStyle}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={iconStyle} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  style={{ ...inputStyle, paddingRight: '48px' }}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(139,92,246,0.7)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(139,92,246,0.25)')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#6b7494',
                    display: 'flex',
                    alignItems: 'center',
                    padding: 0,
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember me + Forgot password */}
            {mode === 'login' && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <div
                    onClick={() => setRememberMe(!rememberMe)}
                    style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '4px',
                      border: `1.5px solid ${rememberMe ? '#7c3aed' : 'rgba(139,92,246,0.4)'}`,
                      background: rememberMe ? '#7c3aed' : 'rgba(10,6,28,0.8)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                    }}
                  >
                    {rememberMe && (
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span style={{ fontSize: '13px', color: '#8b92a5' }}>Remember me</span>
                </label>
                <button
                  type="button"
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '13px',
                    color: '#7c3aed',
                    cursor: 'pointer',
                    fontWeight: 500,
                  }}
                  onMouseOver={(e) => (e.target.style.color = '#a78bfa')}
                  onMouseOut={(e) => (e.target.style.color = '#7c3aed')}
                >
                  Forgot password?
                </button>
              </div>
            )}

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{ color: '#f87171', fontSize: '12px', textAlign: 'center', margin: 0 }}
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Sign In Button */}
            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '12px',
                border: 'none',
                background: 'linear-gradient(135deg, #9333ea 0%, #7c3aed 45%, #4f46e5 100%)',
                boxShadow: '0 4px 28px rgba(124,58,237,0.5)',
                color: '#fff',
                fontSize: '15px',
                fontWeight: 700,
                cursor: submitting ? 'not-allowed' : 'pointer',
                opacity: submitting ? 0.7 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginTop: '4px',
                transition: 'box-shadow 0.2s',
              }}
            >
              {submitting ? (
                <><Loader2 size={17} className="animate-spin" /> Signing in…</>
              ) : (
                <>{mode === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight size={17} /></>
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '20px 0' }}>
            <div style={{ flex: 1, height: '1px', background: 'rgba(139,92,246,0.18)' }} />
            <span style={{ fontSize: '12px', color: '#555e7a', whiteSpace: 'nowrap' }}>or continue with</span>
            <div style={{ flex: 1, height: '1px', background: 'rgba(139,92,246,0.18)' }} />
          </div>

          {/* Google Button */}
          <motion.button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={googleLoading}
            whileHover={{ scale: 1.015, borderColor: 'rgba(139,92,246,0.5)' }}
            whileTap={{ scale: 0.985 }}
            style={{
              width: '100%',
              padding: '13px',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(10,6,28,0.85)',
              color: '#ffffff',
              fontSize: '14px',
              fontWeight: 600,
              cursor: googleLoading ? 'not-allowed' : 'pointer',
              opacity: googleLoading ? 0.7 : 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              transition: 'border-color 0.2s',
            }}
          >
            {googleLoading ? (
              <><Loader2 size={17} className="animate-spin" /> Connecting…</>
            ) : (
              <><GoogleIcon /> Continue with Google</>
            )}
          </motion.button>

          {/* Toggle mode */}
          <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '13px', color: '#8b92a5' }}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError('') }}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '13px',
                fontWeight: 600,
                color: '#7c3aed',
                cursor: 'pointer',
              }}
              onMouseOver={(e) => (e.target.style.color = '#a78bfa')}
              onMouseOut={(e) => (e.target.style.color = '#7c3aed')}
            >
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

// ── Shared styles ─────────────────────────────────────────────────────────────
const labelStyle = {
  display: 'block',
  fontSize: '12.5px',
  fontWeight: 500,
  color: '#8b92a5',
  marginBottom: '7px',
}

const iconStyle = {
  position: 'absolute',
  left: '14px',
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#6b7494',
  pointerEvents: 'none',
}

const inputStyle = {
  width: '100%',
  padding: '13px 14px 13px 42px',
  borderRadius: '10px',
  border: '1px solid rgba(139,92,246,0.25)',
  background: 'rgba(10,6,28,0.8)',
  color: '#ffffff',
  fontSize: '13.5px',
  outline: 'none',
  boxSizing: 'border-box',
  transition: 'border-color 0.2s',
}
