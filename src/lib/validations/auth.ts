import { z } from 'zod'

export type AuthMessages = {
  emailInvalid: string
  passwordMin: string
  nameMin2: string
  nameMax80: string
}

export type RegisterMessages = AuthMessages & {
  passwordMismatch: string
}

export function buildLoginSchema(m: AuthMessages) {
  return z.object({
    email: z.string().email(m.emailInvalid),
    password: z.string().min(8, m.passwordMin),
  })
}

export function buildRegisterSchema(m: RegisterMessages) {
  return z
    .object({
      businessName: z.string().min(2, m.nameMin2).max(80, m.nameMax80),
      email: z.string().email(m.emailInvalid),
      password: z.string().min(8, m.passwordMin),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: m.passwordMismatch,
      path: ['confirmPassword'],
    })
}

const ES_DEFAULTS: RegisterMessages = {
  emailInvalid: 'Email inválido',
  passwordMin: 'Mínimo 8 caracteres',
  nameMin2: 'Mínimo 2 caracteres',
  nameMax80: 'Máximo 80 caracteres',
  passwordMismatch: 'Las contraseñas no coinciden',
}

export const loginSchema = buildLoginSchema(ES_DEFAULTS)
export const registerSchema = buildRegisterSchema(ES_DEFAULTS)

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
