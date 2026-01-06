'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

type User = {
  name: string
  picture: string
}

export default function AuthGooglePage() {
  const [message, setMessage] = useState('')
  const [user, setUser] = useState<User | null>(null)
  const [files, setFiles] = useState<string[]>([])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const code = params.get('code')
    const state = params.get('state')

    if (!code || !state) {
      setMessage('⚠️ Нет параметра code')
      return
    }

    fetch('http://localhost:8000/auth/google/callback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, state }),
    })
      .then(res => {
        if (!res.ok) throw new Error('Ошибка сервера')
        return res.json()
      })
      .then(data => {
        setUser(data.user)
        setFiles(data.files ?? [])
      })
      .catch(() => setMessage('Ошибка авторизации'))
  }, [])

  return (
    <div className="auth-page">
      <Link href="/" className="back-link">
        ← На главную
      </Link>

      <div className="container">
        {!user && !message && (
          <h1 className="loading-text">Обработка авторизации...</h1>
        )}

        {message && <div className="message">{message}</div>}

        {user && (
          <>
            <div className="welcome">
              Добро пожаловать, <strong>{user.name}</strong>!
            </div>

            <img src={user.picture} className="avatar" />

            {files.length > 0 && (
              <div className="files">
                <h2>Ваши файлы в Google Drive:</h2>
                <ul>
                  {files.map(file => (
                    <li key={file}>{file}</li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
