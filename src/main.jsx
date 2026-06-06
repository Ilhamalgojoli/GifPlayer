import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { WindowGif } from './component/windowGif.jsx'

function Root(){
  const pathName = window.location.pathname;

  console.log(pathName);

  if(pathName === '/gif'){
    return <WindowGif />
  }

  return <App />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
