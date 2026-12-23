
import { useEffect, useRef, useState } from 'react'

const SPEECH_LANGUAGES = {
  en: 'en-IN',
  hi: 'hi-IN',
  pa: 'pa-IN',
}

const LANGUAGE_NAMES = {
  en: 'English',
  hi: 'Hindi',
  pa: 'Punjabi',
}

export default function VoiceInput({ lang = 'en', onApply }) {
  const [transcript, setTranscript] = useState('')
  const [interim, setInterim] = useState('')
  const [listening, setListening] = useState(false)
  const [error, setError] = useState('')

  const recognitionRef = useRef(null)
  const transcriptRef = useRef('')

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition

  const supported = Boolean(SpeechRecognition)

  function startListening() {
    if (!supported) {
      setError('Speech recognition is not supported in this browser. Please type your details.')
      return
    }

    setError('')
    setInterim('')

    try {
      const recognition = new SpeechRecognition()

      recognition.lang = SPEECH_LANGUAGES[lang] || 'en-IN'
      recognition.continuous = false
      recognition.interimResults = true
      recognition.maxAlternatives = 1

      recognition.onstart = () => {
        setListening(true)
      }

      recognition.onresult = (event) => {
        let finalText = ''
        let interimText = ''

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i]
          const text = result[0].transcript

          if (result.isFinal) {
            finalText += text
          } else {
            interimText += text
          }
        }

        if (finalText) {
          transcriptRef.current = (
            transcriptRef.current +
            (transcriptRef.current ? ' ' : '') +
            finalText
          ).trim()

          setTranscript(transcriptRef.current)
        }

        setInterim(interimText)
      }

      recognition.onerror = (event) => {
        const messages = {
          'not-allowed': 'Microphone permission denied. Please allow microphone access or type your details.',
          'no-speech': 'No speech detected. Please try again.',
          'audio-capture': 'No microphone was found. Please check your device.',
          network: 'Speech recognition network error. Please try again.',
        }

        setError(
          messages[event.error] ||
          'Something went wrong with voice recognition. Please try again.'
        )
        setListening(false)
      }

      recognition.onend = () => {
        setListening(false)
        setInterim('')
      }

      recognitionRef.current = recognition
      recognition.start()
    } catch {
      setListening(false)
      setError('Could not start the microphone. Please try again.')
    }
  }

  function stopListening() {
    recognitionRef.current?.stop()
    setListening(false)
  }

  function handleTranscriptChange(value) {
    transcriptRef.current = value
    setTranscript(value)
  }

  function applyTranscript() {
    const text = transcript.trim()

    if (text && onApply) {
      onApply(text)
    }
  }

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort()
    }
  }, [])

  return (
    <section className="rounded-2xl border-2 border-orange-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Speak your crop details
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Speak in {LANGUAGE_NAMES[lang] || 'English'}
          </p>
        </div>

        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700">
          Voice input
        </span>
      </div>

      <button
        type="button"
        onClick={listening ? stopListening : startListening}
        className="mt-4 flex w-full items-center justify-center gap-3 rounded-xl bg-orange-500 px-4 py-4 text-lg font-bold text-white transition hover:bg-orange-600 active:scale-[0.98]"
        aria-label={listening ? 'Stop recording' : 'Start voice recording'}
      >
        <span className="text-2xl" aria-hidden="true">
          {listening ? '■' : '🎙'}
        </span>
        {listening ? 'Stop recording' : 'Start speaking'}
      </button>

      {listening && (
        <p className="mt-3 text-center text-sm font-semibold text-orange-600" role="status">
          Listening... Speak clearly.
        </p>
      )}

      {error && (
        <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700" role="alert">
          {error}
        </p>
      )}

      {!supported && (
        <p className="mt-3 text-sm text-gray-600">
          Voice recognition is unavailable in this browser. You can still type below.
        </p>
      )}

      <label
        htmlFor="voice-transcript"
        className="mt-4 block text-sm font-bold text-gray-800"
      >
        Review and edit what you said
      </label>

      <textarea
        id="voice-transcript"
        value={transcript + (interim ? (transcript ? ' ' : '') + interim : '')}
        onChange={(event) => handleTranscriptChange(event.target.value)}
        placeholder="Your recognised words will appear here. You can also type manually..."
        rows={4}
        className="mt-2 w-full resize-y rounded-xl border-2 border-gray-200 p-3 text-base text-gray-900 outline-none focus:border-orange-400"
      />

      <p className="mt-2 text-xs text-gray-500">
        Please check the recognised words before applying them.
      </p>

      <button
        type="button"
        onClick={applyTranscript}
        disabled={!transcript.trim() || listening}
        className="mt-3 w-full rounded-xl border-2 border-orange-500 px-4 py-3 font-bold text-orange-700 transition hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Use these details
      </button>
    </section>
  )
}
