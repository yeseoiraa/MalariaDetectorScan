import { useCallback, useEffect, useReducer, useRef } from 'react'
import { predictImage } from '../services/api.js'
import { validateFile } from '../utils/validateFile.js'

// status: idle -> selected -> loading -> success | error
const initial = { status: 'idle', file: null, previewUrl: null, result: null, error: null }

function reducer(state, action) {
  switch (action.type) {
    case 'SELECT':
      return { ...initial, status: 'selected', file: action.file, previewUrl: action.previewUrl }
    case 'INVALID':
      return { ...initial, error: action.error }
    case 'SUBMIT':
      return { ...state, status: 'loading', error: null }
    case 'SUCCESS':
      return { ...state, status: 'success', result: action.result }
    case 'FAIL': // kembali ke preview supaya bisa coba lagi
      return { ...state, status: 'selected', error: action.error }
    case 'RESET':
      return initial
    default:
      return state
  }
}

export default function useDetection() {
  const [state, dispatch] = useReducer(reducer, initial)
  const urlRef = useRef(null)

  const revoke = () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    urlRef.current = null
  }
  useEffect(() => revoke, [])

  const selectFile = useCallback((file) => {
    const error = validateFile(file)
    if (error) return dispatch({ type: 'INVALID', error })
    revoke()
    urlRef.current = URL.createObjectURL(file)
    dispatch({ type: 'SELECT', file, previewUrl: urlRef.current })
  }, [])

  const submit = useCallback(async () => {
    if (!state.file) return
    dispatch({ type: 'SUBMIT' })
    try {
      const result = await predictImage(state.file)
      dispatch({ type: 'SUCCESS', result })
    } catch (e) {
      dispatch({ type: 'FAIL', error: e.message })
    }
  }, [state.file])

  const reset = useCallback(() => {
    revoke()
    dispatch({ type: 'RESET' })
  }, [])

  // 0 = upload/preview, 1 = loading, 2 = hasil
  const step = state.status === 'loading' ? 1 : state.status === 'success' ? 2 : 0

  return { ...state, step, selectFile, submit, reset }
}
