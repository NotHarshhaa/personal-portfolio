import { z } from 'zod'

const nameRegex = /^[A-Za-zÀ-ÿ' -]{2,}$/
const urlPattern = /(?:https?:\/\/|www\.|href\s*=)/i

export const getFormSchema = () =>
  z.object({
    firstName: z
      .string()
      .trim()
      .min(2, 'First name must be at least 2 characters.')
      .max(50, 'First name must be less than 50 characters.')
      .regex(nameRegex, 'First name must contain only letters.'),
    lastName: z
      .string()
      .trim()
      .optional()
      .refine(
        (val) => !val || (val.length >= 2 && val.length <= 50 && nameRegex.test(val)),
        {
          message: 'Last name must be 2-50 characters and contain only letters.'
        }
      ),
    email: z
      .string()
      .trim()
      .email('Email must be a valid email address.')
      .min(5, 'Email must be at least 5 characters.')
      .max(100, 'Email must be less than 100 characters.'),
    message: z
      .string()
      .trim()
      .min(10, 'Message must be at least 10 characters.')
      .max(500, 'Message must be less than 500 characters.')
      .refine((value) => !urlPattern.test(value), {
        message: 'Message must not contain URLs.'
      }),
    honeypot: z.string().optional()
  })

export type FormValues = z.infer<ReturnType<typeof getFormSchema>>
