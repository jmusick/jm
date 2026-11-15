import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

const subscribeToNothing = () => () => {}

// Turnstile site keys are public. Local runs (vite dev or wrangler pages dev)
// use Cloudflare's always-pass test key, which pairs with the test secret in
// .dev.vars.example.
const getTurnstileSiteKey = () =>
  ['localhost', '127.0.0.1'].includes(window.location.hostname)
    ? '1x00000000000000000000AA'
    : '0x4AAAAAAFFsS0J0AZW7rS83'

const CAPTCHA_EXPIRED_MESSAGE = 'The spam check expired and is refreshing.'
const CAPTCHA_ERROR_MESSAGE =
  'The spam check hit an error. Please complete it again or refresh the page.'

let turnstileLoader
const loadTurnstile = () => {
  turnstileLoader ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src =
      'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.async = true
    script.onload = () => resolve(window.turnstile)
    script.onerror = () => {
      turnstileLoader = undefined
      script.remove()
      reject(new Error('Turnstile failed to load'))
    }
    document.head.appendChild(script)
  })
  return turnstileLoader
}

const emptyForm = { name: '', email: '', message: '', website: '' }

function ContactForm() {
  const [formData, setFormData] = useState(emptyForm)
  const [formStatus, setFormStatus] = useState(null)
  const [fieldError, setFieldError] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [captchaToken, setCaptchaToken] = useState('')
  const formRef = useRef(null)
  const turnstileRef = useRef(null)
  const turnstileWidgetId = useRef(null)
  const errorTimer = useRef(null)
  // The page is prerendered, so the form exists before (or without) JavaScript.
  // Sending stays disabled until hydration, when the submit handler is attached.
  const isHydrated = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false
  )

  useEffect(() => {
    let cancelled = false
    let started = false
    let observer
    const form = formRef.current

    // Turnstile loads about 2 MB of challenge resources, so wait until the
    // form is near the viewport or something in it gets focus.
    const startTurnstile = () => {
      if (started) return
      started = true
      observer?.disconnect()
      form?.removeEventListener('focusin', startTurnstile)
      renderTurnstile()
    }

    const renderTurnstile = () => loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !turnstileRef.current) return
        turnstileWidgetId.current = turnstile.render(turnstileRef.current, {
          sitekey: getTurnstileSiteKey(),
          action: 'contact',
          theme: 'light',
          size: 'compact',
          callback: (token) => {
            setCaptchaToken(token)
            setFormStatus((prev) =>
              prev?.message === CAPTCHA_EXPIRED_MESSAGE ? null : prev
            )
          },
          // Turnstile refreshes expired tokens on its own, so only note it.
          'expired-callback': () => {
            setCaptchaToken('')
            setFormStatus((prev) =>
              prev?.type === 'success'
                ? prev
                : { type: 'info', message: CAPTCHA_EXPIRED_MESSAGE }
            )
          },
          'error-callback': () => {
            setCaptchaToken('')
            setFormStatus((prev) =>
              prev?.type === 'success' || prev?.message === CAPTCHA_ERROR_MESSAGE
                ? prev
                : { type: 'error', message: CAPTCHA_ERROR_MESSAGE }
            )
          },
        })
      })
      .catch(() => {
        setFormStatus({
          type: 'error',
          message:
            'The spam check could not load. Please refresh the page and try again.',
        })
      })

    if (form && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) startTurnstile()
        },
        { rootMargin: '800px 0px' }
      )
      observer.observe(form)
      form.addEventListener('focusin', startTurnstile)
    } else {
      startTurnstile()
    }

    return () => {
      cancelled = true
      observer?.disconnect()
      form?.removeEventListener('focusin', startTurnstile)
      clearTimeout(errorTimer.current)
      if (turnstileWidgetId.current !== null) {
        window.turnstile?.remove(turnstileWidgetId.current)
        turnstileWidgetId.current = null
      }
    }
  }, [])

  // Turnstile tokens are single-use, so get a fresh one after every attempt.
  const resetCaptcha = () => {
    setCaptchaToken('')
    if (turnstileWidgetId.current !== null) {
      window.turnstile?.reset(turnstileWidgetId.current)
    }
  }

  // Clear the region first so a repeated identical error is announced again.
  const showError = (message) => {
    clearTimeout(errorTimer.current)
    setFormStatus(null)
    errorTimer.current = setTimeout(() => {
      setFormStatus({ type: 'error', message })
    }, 50)
  }

  const fieldErrorProps = (name) => ({
    'aria-invalid': fieldError?.field === name ? 'true' : undefined,
    'aria-describedby': fieldError?.field === name ? `${name}-error` : undefined,
  })

  const renderFieldError = (name) => (
    <p id={`${name}-error`} className="field-error" hidden={fieldError?.field !== name}>
      {fieldError?.field === name ? fieldError.message : ''}
    </p>
  )

  const statusMessage =
    formStatus && formStatus.type !== 'error' ? formStatus.message : ''
  const alertMessage = formStatus?.type === 'error' ? formStatus.message : ''

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setFieldError((prev) => (prev?.field === name ? null : prev))
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    clearTimeout(errorTimer.current)
    setFieldError(null)

    if (!captchaToken) {
      showError('Please wait for the spam check to finish, then try again.')
      return
    }

    setIsSubmitting(true)
    setFormStatus({ type: 'info', message: 'Sending your message...' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, captchaToken }),
      })
      const result = await response.json().catch(() => null)

      if (!response.ok) {
        if (['name', 'email', 'message'].includes(result?.field)) {
          setFieldError({ field: result.field, message: result.error })
        }
        showError(result?.error || 'Failed to send message. Please try again.')
        return
      }

      setFormStatus({
        type: 'success',
        message: result?.message || "Message sent! I'll get back to you soon.",
      })
      setFormData(emptyForm)
    } catch (error) {
      console.error('Form submission error:', error)
      showError('Could not reach the server. Please try again in a moment.')
    } finally {
      resetCaptcha()
      setIsSubmitting(false)
    }
  }

  return (
    <form
      ref={formRef}
      method="post"
      action="/api/contact"
      onSubmit={handleFormSubmit}
      className="contact-form"
    >
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          autoComplete="name"
          value={formData.name}
          onChange={handleFormChange}
          required
          placeholder="Your name"
          {...fieldErrorProps('name')}
        />
        {renderFieldError('name')}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleFormChange}
          required
          placeholder="your@email.com"
          {...fieldErrorProps('email')}
        />
        {renderFieldError('email')}
      </div>

      <div className="form-group message-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleFormChange}
          required
          placeholder="Your message..."
          {...fieldErrorProps('message')}
          rows={5}
        />
        {renderFieldError('message')}
      </div>

      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          value={formData.website}
          onChange={handleFormChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div ref={turnstileRef} className="cf-turnstile" />

      <button
        type="submit"
        disabled={isSubmitting || !isHydrated}
        className="submit-button"
      >
        {isSubmitting ? 'Sending...' : 'Send message'}
      </button>

      <div
        className={statusMessage ? `form-status ${formStatus.type}` : 'form-status'}
        role="status"
      >
        {statusMessage}
      </div>
      <div
        className={alertMessage ? 'form-status error' : 'form-status'}
        role="alert"
      >
        {alertMessage}
      </div>
    </form>
  )
}

export default ContactForm
