import type { ChangeEvent, SubmitEvent } from 'react'
import { useState } from 'react'

import { UI_COPY } from '@/shared/content/ui-copy'
import { cx } from '@/shared/lib/cx'

import { CONTACT_CONFIRM_WORD } from '../../constants'
import s from './ContactApp.module.css'

type ContactStatus = 'idle' | 'sending' | 'sent' | 'error'

interface ContactFormState {
  from: string
  email: string
  subject: string
  message: string
  confirm: string
}

const INITIAL_FORM: ContactFormState = {
  from: '',
  email: '',
  subject: '',
  message: '',
  confirm: '',
}

// Окно Contact — форма с антиспам-подтверждением «введите send» и отправкой через EmailJS напрямую из браузера (раздел 5)
export const ContactApp = () => {
  const copy = UI_COPY.desktop.apps.contact
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM)
  const [status, setStatus] = useState<ContactStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const isConfirmed = form.confirm.trim().toLowerCase() === CONTACT_CONFIRM_WORD
  const isSending = status === 'sending'

  const handleFieldChange =
    (field: keyof ContactFormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((current) => ({ ...current, [field]: event.target.value }))
    }

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isConfirmed || isSending) return

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (!serviceId || !templateId || !publicKey) {
      setStatus('error')
      setErrorMessage(copy.misconfiguredMessage)
      return
    }

    setStatus('sending')
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: form.from,
            from_email: form.email,
            reply_to: form.email,
            subject: form.subject,
            message: form.message,
          },
        }),
      })
      if (!response.ok) throw new Error('contact request failed')
      setStatus('sent')
    } catch {
      setStatus('error')
      setErrorMessage(copy.errorMessage)
    }
  }

  if (status === 'sent') {
    return <p className={s.statusMessage}>{copy.sentMessage}</p>
  }

  return (
    <form className={s.form} onSubmit={handleSubmit}>
      {status === 'error' && <p className={cx(s.statusMessage, s.statusError)}>{errorMessage}</p>}

      <label className={s.field}>
        <span className={s.label}>{copy.fromLabel}</span>
        <input
          type="text"
          className={s.input}
          value={form.from}
          onChange={handleFieldChange('from')}
          placeholder={copy.fromPlaceholder}
          required
        />
      </label>

      <label className={s.field}>
        <span className={s.label}>{copy.emailLabel}</span>
        <input
          type="email"
          className={s.input}
          value={form.email}
          onChange={handleFieldChange('email')}
          placeholder={copy.emailPlaceholder}
          required
        />
      </label>

      <label className={s.field}>
        <span className={s.label}>{copy.subjectLabel}</span>
        <input
          type="text"
          className={s.input}
          value={form.subject}
          onChange={handleFieldChange('subject')}
          placeholder={copy.subjectPlaceholder}
          required
        />
      </label>

      <label className={s.field}>
        <span className={s.label}>{copy.messageLabel}</span>
        <textarea
          className={cx(s.input, s.textarea)}
          value={form.message}
          onChange={handleFieldChange('message')}
          placeholder={copy.messagePlaceholder}
          required
        />
      </label>

      <label className={s.field}>
        <span className={s.label}>{copy.confirmLabel}</span>
        <input
          type="text"
          className={s.input}
          value={form.confirm}
          onChange={handleFieldChange('confirm')}
          placeholder={copy.confirmPlaceholder}
          autoComplete="off"
          required
        />
      </label>

      <button type="submit" className={s.submit} disabled={!isConfirmed || isSending}>
        {isSending ? copy.sendingLabel : copy.submitLabel}
      </button>
    </form>
  )
}
