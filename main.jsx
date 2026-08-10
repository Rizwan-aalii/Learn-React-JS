import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import MoviesAPI from './assets/phase-2/pract/MoviesAPI.jsx'
import Routers from './assets/phase-3/Routes.jsx'


createRoot(document.getElementById('root')).render(

    <Routers  />
)
