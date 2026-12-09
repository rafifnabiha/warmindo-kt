
import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Coffee,
  Eye,
  EyeOff,
  LockKeyhole,
  UserRound,
} from 'lucide-react'
import { supabase } from '../lib/supabase'

const USERNAME_DOMAIN = 'login.warmindo.internal'

export default function AuthScreen() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'error' | 'success'>('error')

  // Mengubah username menjadi identitas email internal Supabase.
  function usernameToEmail(value: string) {
    return `${value.trim().toLowerCase()}@${USERNAME_DOMAIN}`
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (loading) return

    setLoading(true)
    setMessage('')

    const cleanUsername = username.trim().toLowerCase()

    // Validasi username.
    if (!/^[a-z0-9_]{3,20}$/.test(cleanUsername)) {
      setMessageType('error')
      setMessage(
        'Username harus 3-20 karakter dan hanya boleh menggunakan huruf kecil, angka, atau underscore.'
      )
      setLoading(false)
      return
    }

    if (password.length < 6) {
      setMessageType('error')
      setMessage('Password minimal 6 karakter.')
      setLoading(false)
      return
    }

    const internalEmail = usernameToEmail(cleanUsername)

    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({
          email: internalEmail,
          password,
        })

        if (error) throw error

        setMessageType('success')
        setMessage('Login berhasil! Selamat datang.')
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: internalEmail,
          password,
          options: {
            data: {
              username: cleanUsername,
            },
          },
        })

        if (error) throw error

        if (data.session) {
          setMessageType('success')
          setMessage('Pendaftaran berhasil! Akun kamu sudah siap digunakan.')
        } else {
          setMessageType('success')
          setMessage(
            'Pendaftaran berhasil. Jika akun belum bisa digunakan, periksa pengaturan konfirmasi email Supabase.'
          )
        }
      }
    } catch (error) {
      setMessageType('error')

      const errorMessage =
        error instanceof Error ? error.message : 'Terjadi kesalahan.'

      if (
        errorMessage.toLowerCase().includes('already registered') ||
        errorMessage.toLowerCase().includes('user already registered')
      ) {
        setMessage('Username sudah digunakan. Silakan pilih username lain.')
      } else if (
        errorMessage.toLowerCase().includes('invalid login credentials')
      ) {
        setMessage('Username atau password salah.')
      } else if (
        errorMessage.toLowerCase().includes('rate limit')
      ) {
        setMessage(
          'Permintaan terlalu banyak. Silakan tunggu beberapa saat sebelum mencoba kembali.'
        )
      } else {
        setMessage(errorMessage)
      }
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

        <h1>
          {mode === 'login' ? 'Selamat datang' : 'Buat akun baru'}
        </h1>

        <p className="muted">
          Kelola catatan usaha jadi lebih rapi dan mudah dipantau.
        </p>

        <form onSubmit={submit} className="auth-form">
          <label>Username</label>

          <div className="input-icon">
            <UserRound size={17} />

            <input
              type="text"
              required
              minLength={3}
              maxLength={20}
              autoComplete="username"
              value={username}
              onChange={event => setUsername(event.target.value)}
              placeholder="Masukkan username"
            />
          </div>

          <label>Password</label>

          <div className="input-icon">
            <LockKeyhole size={17} />

            <input
              type={show ? 'text' : 'password'}
              minLength={6}
              required
              autoComplete={
                mode === 'login' ? 'current-password' : 'new-password'
              }
              value={password}
              onChange={event => setPassword(event.target.value)}
              placeholder="Minimal 6 karakter"
            />

            <button
              type="button"
              className="icon-btn"
              onClick={() => setShow(!show)}
              aria-label={
                show ? 'Sembunyikan password' : 'Tampilkan password'
              }
            >
              {show ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          {message && (
            <div
              className="notice"
              role="alert"
              style={{
                color: messageType === 'error' ? '#dc2626' : '#15803d',
              }}
            >
              {message}
            </div>
          )}

          <button
            type="submit"
            className="primary-btn full"
            disabled={loading}
          >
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
              setPassword('')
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
