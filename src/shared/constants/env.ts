import * as yup from 'yup'
import { showToast } from '../services/toast.service'

const envSchema = yup.object({
  VITE_API_BASE_URL: yup.string().required(),
  VITE_APP_ENV: yup.string().oneOf(['development', 'production']).required(),
  VITE_SECRET: yup.string().required(),
  VITE_API_VERSION: yup.string().required(),
})

const env = {
  VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
  VITE_APP_ENV: import.meta.env.VITE_APP_ENV,
  VITE_SECRET: import.meta.env.VITE_ENCRYPTION_SECRET_KEY,
  VITE_API_VERSION: import.meta.env.VITE_API_VERSION,
}

try {
  envSchema.validateSync(env, { abortEarly: false })
} catch (error) {
  if (error instanceof yup.ValidationError) {
    showToast(error.errors.join('\n'), 'error')
  }
  throw error
}

export const ENV = {
  API_BASE_URL: env.VITE_API_BASE_URL,
  APP_ENV: env.VITE_APP_ENV,
  SECRET_KEY: env.VITE_SECRET,
  API_VERSION: env.VITE_API_VERSION,
}
