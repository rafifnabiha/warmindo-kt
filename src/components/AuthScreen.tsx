import { useState } from 'react'
import type { FormEvent } from 'react'
import { Coffee, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function AuthScreen() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const result =
        mode === 'login'
          ? await supabase.auth.signInWithPassword({ email, password })
          : await supabase.auth.signUp({ email, password })

      if (result.error) {
        setMessage(result.error.message)
      } else if (mode === 'signup') {
        setMessage(
          'Pendaftaran berhasil. Cek email jika verifikasi akun diaktifkan.'
        )
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : 'Terjadi kesalahan.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-wrap">
      <section className="auth-card">
        <div className="brand-mark">
          <Coffee size={25} />
        </div>

        <p className="eyebrow">WARMINDO MANAGEMENT</p>
        <h1>{mode === 'login' ? 'Selamat datang' : 'Buat akun baru'}</h1>
        <p className="muted">
          Kelola catatan usaha jadi lebih rapi dan mudah dipantau.
        </p>

        <form onSubmit={submit} className="auth-form">
          <label>Email</label>
          <div className="input-icon">
            <Mail size={17} />
            <input
              type="email"
              required
              value={email}
              onChange={event => setEmail(event.target.value)}
              placeholder="nama@email.com"
            />
          </div>

          <label>Password</label>
          <div className="input-icon">
            <LockKeyhole size={17} />
            <input
              type={show ? 'text' : 'password'}
              minLength={6}
              required
              value={password}
              onChange={event => setPassword(event.target.value)}
              placeholder="Minimal 6 karakter"
            />
            <button
              type="button"
              className="icon-btn"
              onClick={() => setShow(!show)}
              aria-label={show ? 'Sembunyikan password' : 'Tampilkan password'}
            >
              {show ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          {message && <div className="notice">{message}</div>}

          <button className="primary-btn full" disabled={loading}>
            {loading
              ? 'Memproses...'
              : mode === 'login'
                ? 'Masuk ke akun'
                : 'Daftar akun'}
          </button>
        </form>

        <p className="switch-auth">
          {mode === 'login' ? 'Belum punya akun?' : 'Sudah punya akun?'}
          {' '}
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'login' ? 'signup' : 'login')
              setMessage('')
            }}
          >
            {mode === 'login' ? 'Daftar' : 'Masuk'}
          </button>
        </p>

        <p className="tiny muted center">
          Data usaha tersimpan secara online melalui Supabase.
        </p>
      </section>
    </main>
  )
}
