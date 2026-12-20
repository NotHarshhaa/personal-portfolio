'use client'

import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { Send } from 'lucide-react'
import { getFormSchema, type FormValues } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { WavyProgress } from '@/components/ui/progress'
import { TextField } from '@/components/ui/text-field'

export function ContactForm() {
  const [form, setForm] = useState<FormValues>({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    honeypot: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormValues, string>>
  >({})

  const schema = useMemo(() => getFormSchema(), [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (form.honeypot) {
      toast.error('Spam detected.')
      return
    }

    const result = schema.safeParse(form)

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof FormValues, string>> = {}
      result.error.errors.forEach((error) => {
        if (error.path[0]) {
          fieldErrors[error.path[0] as keyof FormValues] = error.message
        }
      })
      setErrors(fieldErrors)
      toast.error('Please fix the errors in the form.')
      return
    }

    try {
      setIsSubmitting(true)
      setErrors({})

      const response = await fetch('/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          firstName: result.data.firstName,
          lastName: result.data.lastName ?? '',
          email: result.data.email,
          message: result.data.message,
          honeypot: form.honeypot
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to send message')
      }

      toast.success('Message sent successfully!')
      setForm({
        firstName: '',
        lastName: '',
        email: '',
        message: '',
        honeypot: ''
      })
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again later.'
      toast.error(errorMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="relative space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="firstName"
          name="firstName"
          label="First name"
          autoComplete="given-name"
          value={form.firstName}
          onChange={handleChange}
          error={errors.firstName}
          required
        />
        <TextField
          id="lastName"
          name="lastName"
          label="Last name"
          autoComplete="family-name"
          value={form.lastName}
          onChange={handleChange}
          error={errors.lastName}
        />
      </div>
      <TextField
        id="email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        value={form.email}
        onChange={handleChange}
        error={errors.email}
        required
      />
      <TextField
        multiline
        id="message"
        name="message"
        label="Message"
        value={form.message}
        onChange={handleChange}
        maxLength={500}
        error={errors.message}
        counter={`${form.message.length}/500`}
        required
      />

      <input
        type="text"
        name="honeypot"
        value={form.honeypot}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px]"
        aria-hidden="true"
      />

      {isSubmitting && <WavyProgress label="Sending message" />}
      <Button type="submit" disabled={isSubmitting} size="lg" className="w-full sm:w-auto">
        <Send aria-hidden="true" />
        {isSubmitting ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  )
}
