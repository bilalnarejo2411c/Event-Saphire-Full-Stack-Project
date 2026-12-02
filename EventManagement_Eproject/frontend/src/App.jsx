import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import AppRoutes from './routes/AppRoutes'

let App = () => {
  return (
    <BrowserRouter>
      <AppRoutes />

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="dark"
        toastStyle={{
          background: '#14213A',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '12px',
        }}
      />
    </BrowserRouter>
  )
}

export default App
