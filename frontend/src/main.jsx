import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './redux/store.js'
import { BrowserRouter } from 'react-router-dom'
import ContextApi from './contextApi/ContextApi.jsx'
import { Provider } from 'react-redux'
createRoot(document.getElementById('root')).render(
   <Provider store={store}>
             <ContextApi>
      <BrowserRouter>
         <App />
      </BrowserRouter>
   </ContextApi>
   </Provider>
 



)
