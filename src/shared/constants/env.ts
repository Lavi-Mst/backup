import * as yup from 'yup'

const envSchema = yup.object({
  VITE_API_BASE_URL: yup.string().required(),
  VITE_APP_ENV: yup.string().oneOf(['development', 'production']).required(),
  VITE_SECRET: yup.string().required(),
  VITE_API_VERSION: yup.string().required(),
  VITE_AGENCY_NAME: yup.string().required(),
  VITE_LOCATION_API_KEY: yup.string().required(),
  VITE_GOOGLE_APIS: yup.string().required(),
})

const env = {
  VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
  VITE_APP_ENV: import.meta.env.VITE_APP_ENV,
  VITE_SECRET: import.meta.env.VITE_ENCRYPTION_SECRET_KEY,
  VITE_API_VERSION: import.meta.env.VITE_API_VERSION,
  VITE_AGENCY_NAME: import.meta.env.VITE_AGENCY_NAME,
  VITE_LOCATION_API_KEY: import.meta.env.VITE_GOOGLE_LOCATION_API_KEY,
  VITE_GOOGLE_APIS: import.meta.env.VITE_GOOGLE_APIS,
}

try {
  envSchema.validateSync(env, { abortEarly: false })
} catch (error) {
  if (error instanceof yup.ValidationError) {
    console.error('ENV VALIDATION FAILED')
    console.error(error.errors)

    document.body.innerHTML = `
      <div style="
        padding:24px;
        font-family:sans-serif;
        background:#fff5f5;
        color:#991b1b;
      ">
        <h2>Environment Configuration Error</h2>
        <pre>${error.errors.join('\n')}</pre>
      </div>
    `
  }

  throw error
}

const ENV = {
  API_BASE_URL: env.VITE_API_BASE_URL,
  APP_ENV: env.VITE_APP_ENV,
  SECRET_KEY: env.VITE_SECRET,
  API_VERSION: env.VITE_API_VERSION,
  AGENCY_NAME: env.VITE_AGENCY_NAME,
  LOCATION_KEY: env.VITE_LOCATION_API_KEY,
  GOOGLE_APIS: env.VITE_GOOGLE_APIS,
}

export default ENV
