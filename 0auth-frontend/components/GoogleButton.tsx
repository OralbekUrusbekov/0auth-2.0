'use client'

export default function GoogleButton() {
  const loginWithGoogle = () => {
    window.location.href = 'http://localhost:8000/auth/google/url'
  }

  return (
    <button className="google-btn" onClick={loginWithGoogle}>
      <img src="/google.webp" width={32} />
      Войти через Google
    </button>
  )
}
