import { useState } from 'react'
import Button from './Button.jsx'
import { explainResult } from '../services/api.js'

// Penjelasan dari LLM. Hanya dipanggil kalau pengguna menekan tombol.
export default function Explanation({ result }) {
  const [state, setState] = useState({ status: 'idle', text: '', error: '' })

  const ask = async () => {
    setState({ status: 'loading', text: '', error: '' })
    try {
      setState({ status: 'done', text: await explainResult(result), error: '' })
    } catch (e) {
      setState({ status: 'idle', text: '', error: e.message })
    }
  }

  return (
    <div className="mt-6 rounded-2xl border border-line bg-page p-5" aria-live="polite">
      <h2 className="text-lg">Apa arti hasil ini?</h2>
      {state.status === 'done' ? (
        <>
          <p className="mt-2 whitespace-pre-line text-base leading-relaxed text-muted">{state.text}</p>
          <p className="mt-3 text-sm text-muted">Ditulis oleh AI (LLM), bisa keliru, dan bukan saran medis.</p>
        </>
      ) : (
        <>
          <p className="mt-2 text-base text-muted">Minta AI menjelaskan hasil klasifikasi dengan bahasa sederhana.</p>
          {state.error && <p role="alert" className="mt-2 text-base text-danger">{state.error}</p>}
          <Button variant="outline" className="mt-3" disabled={state.status === 'loading'} onClick={ask}>
            {state.status === 'loading' ? 'Menyusun penjelasan…' : 'Jelaskan hasil ini'}
          </Button>
        </>
      )}
    </div>
  )
}
