import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

export default function AuthModal() {
  const { isModalOpen, setIsModalOpen, modalMode, setModalMode, login } =
    useAuth()
  const [step, setStep] = useState('input') // 'input' | 'otp'
  const [identifier, setIdentifier] = useState('')
  const [otp, setOtp] = useState(['', '', '', ''])
  const [loading, setLoading] = useState(false)

  if (!isModalOpen) return null

  const handleSend = () => {
    if (!identifier.trim()) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setStep('otp')
    }, 1200)
  }

  const handleOtpChange = (i, val) => {
    if (!/^\d*$/.test(val)) return
    const next = [...otp]
    next[i] = val.slice(-1)
    setOtp(next)
    if (val && i < 3) document.getElementById(`otp-${i + 1}`)?.focus()
  }

  const handleVerify = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      login()
    }, 1000)
  }

  const handleClose = () => {
    setIsModalOpen(false)
    setStep('input')
    setIdentifier('')
    setOtp(['', '', '', ''])
  }

  return (
    <>
      <div
        className='fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4'
        onClick={handleClose}
      >
        <div
          className='w-full max-w-md rounded-2xl p-8 animate-fade-in-scale relative'
          style={{
            background: '#16161C',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            onClick={handleClose}
            className='absolute top-4 right-4 p-2 text-[#888899] hover:text-[#F0F0F5] hover:bg-white/5 rounded-xl transition-all'
          >
            ✕
          </button>

          {/* Logo */}
          <div className='text-center mb-8'>
            <p className='font-display text-2xl tracking-widest text-[#CCFF00] text-glow-neon'>
              CULT THREADS
            </p>
            <p className='text-sm text-[#888899] mt-1'>Wear the dialogue.</p>
          </div>

          {/* Tabs */}
          <div
            className='flex rounded-xl p-1 mb-6'
            style={{ background: 'rgba(255,255,255,0.04)' }}
          >
            {['login', 'signup'].map((mode) => (
              <button
                key={mode}
                onClick={() => {
                  setModalMode(mode)
                  setStep('input')
                }}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg capitalize transition-all ${modalMode === mode ? 'bg-[#CCFF00] text-[#0F0F12]' : 'text-[#888899] hover:text-[#F0F0F5]'}`}
              >
                {mode}
              </button>
            ))}
          </div>

          {step === 'input' ? (
            <div className='space-y-4'>
              <div>
                <label className='text-xs text-[#888899] font-mono uppercase tracking-wider mb-2 block'>
                  {modalMode === 'login'
                    ? 'Email or Phone Number'
                    : 'Your Email Address'}
                </label>
                <input
                  type='text'
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={
                    modalMode === 'login'
                      ? 'arjun@email.com or +91...'
                      : 'yourname@email.com'
                  }
                  className='w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F0F0F5] placeholder-[#444455] input-glow transition-all'
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
              </div>

              {modalMode === 'signup' && (
                <div>
                  <label className='text-xs text-[#888899] font-mono uppercase tracking-wider mb-2 block'>
                    Full Name
                  </label>
                  <input
                    type='text'
                    placeholder='Arjun Mehta'
                    className='w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F0F0F5] placeholder-[#444455] input-glow transition-all'
                  />
                </div>
              )}

              <button
                onClick={handleSend}
                disabled={loading || !identifier.trim()}
                className='w-full py-3.5 font-bold text-[#0F0F12] bg-[#CCFF00] rounded-xl hover:bg-[#d4ff33] glow-neon-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed'
              >
                {loading ? 'Sending OTP...' : 'Continue with OTP →'}
              </button>

              <p className='text-center text-xs text-[#555566]'>
                We'll send a 4-digit OTP to verify your identity
              </p>
            </div>
          ) : (
            <div className='space-y-6'>
              <div className='text-center'>
                <p className='text-sm text-[#888899]'>OTP sent to</p>
                <p className='font-semibold text-[#F0F0F5] mt-1'>
                  {identifier}
                </p>
              </div>

              <div className='flex justify-center gap-3'>
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type='text'
                    inputMode='numeric'
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    className='w-14 h-14 text-center text-xl font-bold text-[#F0F0F5] bg-white/5 border border-white/10 rounded-xl input-glow transition-all'
                    maxLength={1}
                  />
                ))}
              </div>

              <button
                onClick={handleVerify}
                disabled={loading || otp.some((d) => !d)}
                className='w-full py-3.5 font-bold text-[#0F0F12] bg-[#CCFF00] rounded-xl hover:bg-[#d4ff33] glow-neon-sm transition-all disabled:opacity-50'
              >
                {loading ? 'Verifying...' : 'Verify & Login'}
              </button>

              <button
                onClick={() => setStep('input')}
                className='w-full text-sm text-[#888899] hover:text-[#F0F0F5] transition-colors'
              >
                ← Change contact
              </button>
            </div>
          )}

          {/* Divider */}
          <div className='flex items-center gap-4 my-6'>
            <hr
              className='flex-1'
              style={{ borderColor: 'rgba(255,255,255,0.06)' }}
            />
            <span className='text-xs text-[#555566]'>or continue with</span>
            <hr
              className='flex-1'
              style={{ borderColor: 'rgba(255,255,255,0.06)' }}
            />
          </div>

          <button
            onClick={() => login()}
            className='w-full py-3 flex items-center justify-center gap-3 rounded-xl border border-white/10 text-sm font-medium text-[#F0F0F5] hover:bg-white/5 transition-all'
          >
            <svg width='18' height='18' viewBox='0 0 24 24'>
              <path
                fill='#4285F4'
                d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'
              />
              <path
                fill='#34A853'
                d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'
              />
              <path
                fill='#FBBC05'
                d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'
              />
              <path
                fill='#EA4335'
                d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z'
              />
            </svg>
            Continue with Google
          </button>
        </div>
      </div>
    </>
  )
}
