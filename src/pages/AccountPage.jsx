import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function AccountPage() {
  const { isAuth, userPhone, logout } = useAuth()

  if (!isAuth) {
    return (
      <div className="container_inner" style={{ padding: '60px 16px', textAlign: 'center' }}>
        <h1 className="topic__heading" style={{ marginBottom: 16 }}><span>Личный кабинет</span></h1>
        <p style={{ color: '#666', marginBottom: 24 }}>Войдите в аккаунт, чтобы просматривать заказы и настройки.</p>
        <Link to="/" style={{ color: 'var(--theme-base-color, #6c5449)', textDecoration: 'underline' }}>На главную</Link>
      </div>
    )
  }

  return (
    <div className="container_inner" style={{ padding: '40px 16px 60px', maxWidth: 720 }}>
      <h1 className="topic__heading" style={{ marginBottom: 8 }}><span>Личный кабинет</span></h1>
      <p style={{ color: '#666', marginBottom: 32 }}>Телефон: {userPhone}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <section style={{ padding: '20px', background: '#f8f8f8', borderRadius: 8 }}>
          <h2 style={{ margin: '0 0 12px', fontSize: 18, fontWeight: 600 }}>Мои заказы</h2>
          <p style={{ margin: 0, color: '#666', fontSize: 14 }}>Здесь будут отображаться ваши заказы.</p>
        </section>
        <section style={{ padding: '20px', background: '#f8f8f8', borderRadius: 8 }}>
          <h2 style={{ margin: '0 0 12px', fontSize: 18, fontWeight: 600 }}>Профиль</h2>
          <p style={{ margin: 0, color: '#666', fontSize: 14 }}>Настройки учётной записи.</p>
        </section>
        <button
          type="button"
          onClick={logout}
          style={{
            alignSelf: 'flex-start',
            padding: '10px 20px',
            fontSize: 14,
            color: '#666',
            background: '#eee',
            border: '1px solid #ddd',
            borderRadius: 8,
            cursor: 'pointer',
          }}
        >
          Выйти
        </button>
      </div>
    </div>
  )
}

export default AccountPage
