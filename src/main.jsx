import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createHashRouter, RouterProvider } from 'react-router-dom'
import { WindowGif } from './component/windowGif'


const route = createHashRouter([
  {
    path: "/",
    element: <App />
  },
  {
    path: "/gif",
    element: <WindowGif />
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={route} /> 
  </StrictMode>
)
