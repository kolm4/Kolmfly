import { useState, useRef, useEffect } from 'react'
import { formatPhoneInput, useAuth } from '../context/AuthContext'

function AuthModal() {
  const { authModalOpen, setAuthModalOpen, login } = useAuth()
  const [phone, setPhone] = useState('+7 (')
  const [password, setPassword] = useState('')
  const phoneRef = useRef(null)

  useEffect(() => {
    if (authModalOpen) {
      setPhone('+7 (')
      setPassword('')
      setTimeout(() => phoneRef.current?.focus(), 80)
    }
  }, [authModalOpen])

  const handlePhoneChange = (e) => {
    const v = e.target.value
    const formatted = formatPhoneInput(v)
    setPhone(formatted || '+7 (')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    login(phone)
  }

  if (!authModalOpen) return null

  return (
    <div className="auth-modal-overlay" onClick={() => setAuthModalOpen(false)} role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="auth-modal__close" onClick={() => setAuthModalOpen(false)} aria-label="Закрыть">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
        <h2 id="auth-modal-title" className="auth-modal__title">Вход в личный кабинет</h2>
        <p className="auth-modal__subtitle">Введите номер телефона и пароль</p>
        <form className="auth-modal__form" onSubmit={handleSubmit}>
          <label className="auth-modal__label">
            <span className="auth-modal__label-text">Номер телефона</span>
            <input
              ref={phoneRef}
              type="tel"
              className="auth-modal__input"
              value={phone}
              onChange={handlePhoneChange}
              placeholder="+7 (___) ___-__-__"
              autoComplete="tel"
            />
          </label>
          <label className="auth-modal__label">
            <span className="auth-modal__label-text">Пароль</span>
            <input
              type="password"
              className="auth-modal__input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Введите пароль"
              autoComplete="current-password"
            />
          </label>
          <button type="submit" className="auth-modal__submit">Войти</button>
        </form>
      </div>
    </div>
  )
}

export default AuthModal
