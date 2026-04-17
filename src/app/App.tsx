import { RouterProvider } from '@/routes/AppRoute'
import './App.css'
import '@styles/theme.css'
import { Provider } from 'react-redux'
import { persistor, store } from './store/store'
import { PersistGate } from 'redux-persist/integration/react'
import { ToastContainer } from '@/shared/ui/toast_/ToastContainer'
import Loader from '@/shared/ui/loader_/Loader'

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<Loader />} persistor={persistor}>
        <RouterProvider />
        <ToastContainer />
      </PersistGate>
    </Provider>
  )
}

export default App
