import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import "./styles.css"
import CreateAccount from './components/create_acc.jsx'
import Dashboard from './components/dashboard.jsx'
import Help from './components/help.jsx'
import Login from './components/login.jsx'
import AppProvider from './context/AppProvider.jsx'

//Setting up routing
const router = createBrowserRouter([
    { 
      path: "/", 
      element: <CreateAccount />
    },
    { 
      path: "/dashboard",
      element: <Dashboard />
    },
    { 
      path: "/help", 
      element: <Help />
    },
    {
      path: "/login",
      element: <Login />
    }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  </StrictMode>,
)
