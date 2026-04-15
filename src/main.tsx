import { StrictMode } from 'react'

import { createRoot } from 'react-dom/client'

import App from './app/App.tsx'

import ErrorBoundary from './shared/components/errorBoundary/ErrorBoundary.tsx'

import 'antd/dist/reset.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
