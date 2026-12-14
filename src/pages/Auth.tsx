import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { IMG, pic } from '../data/images'

const DEMO_OTP = '123456'
const DEMO_USER = { name: 'Ayesha Khan', phone: '+1 416 555 0199', email: 'ayesha.demo@example.com' }
const phoneOk = (p: string) => p.replace(/\D/g, '').length >= 10

export default function Auth({ mode }: { mode: 'signin' | 'register' }) {
  const { login, toast } = useApp()
  const [params] = useSearchParams()
  const next = params.get('next') || '/shop'
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [step, setStep] = useState<'form' | 'otp'>('form')
  const [otp, setOtp] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const isReg = mode === 'register'

  const sendOtp = (e: FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (isReg && name.trim().length < 2) er.name = 'Please enter your full name.'
    if (!phoneOk(phone)) er.phone = 'Enter a valid 10-digit phone number.'
    if (isReg && !/^\S+@\S+\.\S+$/.test(email)) er.email = 'Enter a valid email address.'
    setErrors(er)
    if (Object.keys(er).length) return
    setStep('otp')
    toast(`SMS to ${phone}: Your Iqbal Foods ${isReg ? 'registration' : 'login'} code is ${DEMO_OTP}. It expires in 5 minutes.`, 'sms')
  }

  const verify = (e: FormEvent) => {
    e.preventDefault()
    if (otp !== DEMO_OTP) {
      setErrors({ otp: 'That code is incorrect. Use the demo code 123456.' })
      return
    }
    login({
      id: `u-${phone.replace(/\D/g, '')}`,
      name: isReg ? name.trim() : name.trim() || DEMO_USER.name,
      phone,
      email: isReg ? email : email || DEMO_USER.email,
    })
    toast(isReg ? 'Welcome to Iqbal Foods! Your account is verified.' : 'Signed in successfully.', 'success')
    nav(next, { replace: true })
  }

  const guest = () => {
    login({ id: 'guest-demo', name: 'Guest Shopper', phone: '+1 416 555 0100', email: 'guest@example.com', guest: true })
    toast('You are browsing as a guest (demo mode).', 'info')
    nav(next, { replace: true })
  }

  const fillDemo = () => {
    setName(DEMO_USER.name)
    setPhone(DEMO_USER.phone)
    setEmail(DEMO_USER.email)
  }

  return (
    <section className="auth">
      <div className="auth-art" style={{ backgroundImage: `url(${pic(IMG.steakPlate, 1200)})` }} aria-hidden="true">
        <div className="maroon-box small">
          <h2>{isReg ? 'Join the family table' : 'Welcome back'}</h2>
          <p>Order ahead from your nearest Iqbal Foods and pick up fresh today.</p>
        </div>
      </div>

      <div className="auth-panel">
        <div className="auth-card">
          <p className="kicker">{isReg ? 'Create account' : 'Sign in'}</p>
          <h1>{step === 'otp' ? 'Verify your phone' : isReg ? 'Register' : 'Sign in with your phone'}</h1>

          {step === 'form' ? (
            <form onSubmit={sendOtp} noValidate>
              {isReg && (
                <div className="field">
                  <label htmlFor="name">Full name</label>
                  <input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
                  {errors.name && <p id="name-err" className="field-err" role="alert">{errors.name}</p>}
                </div>
              )}
              <div className="field">
                <label htmlFor="phone">Mobile number</label>
                <input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 416 555 0199" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-err' : undefined} />
                {errors.phone && <p id="phone-err" className="field-err" role="alert">{errors.phone}</p>}
              </div>
              {isReg && (
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} />
                  {errors.email && <p id="email-err" className="field-err" role="alert">{errors.email}</p>}
                </div>
              )}
              <button className="btn btn-maroon block">Send SMS code</button>
              <button type="button" className="link-btn" onClick={fillDemo}>Fill demo details</button>
            </form>
          ) : (
            <form onSubmit={verify} noValidate>
              <p className="muted">We sent a 6-digit code to <strong>{phone}</strong>.</p>
              <div className="demo-box">Demo OTP: <strong>{DEMO_OTP}</strong></div>
              <div className="field">
                <label htmlFor="otp">Verification code</label>
                <input
                  id="otp"
                  inputMode="numeric"
                  maxLength={6}
                  className="otp-input"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  autoFocus
                  autoComplete="one-time-code"
                  aria-invalid={!!errors.otp}
                  aria-describedby={errors.otp ? 'otp-err' : undefined}
                />
                {errors.otp && <p id="otp-err" className="field-err" role="alert">{errors.otp}</p>}
              </div>
              <button className="btn btn-maroon block">Verify &amp; continue</button>
              <button type="button" className="link-btn" onClick={() => { setStep('form'); setOtp(''); setErrors({}) }}>Change number</button>
            </form>
          )}

          <div className="divider"><span>or</span></div>
          <button className="btn btn-navy block" onClick={guest}>Continue as guest</button>
          <p className="muted small center">Guest mode lets you test the full flow end-to-end.</p>

          <p className="auth-switch">
            {isReg ? (
              <>Already have an account? <Link to={`/signin?next=${encodeURIComponent(next)}`}>Sign in</Link></>
            ) : (
              <>New to Iqbal Foods? <Link to={`/register?next=${encodeURIComponent(next)}`}>Create an account</Link></>
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
