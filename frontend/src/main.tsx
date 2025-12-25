import React from "react"; //  Imports the React library
import { StrictMode } from 'react' 
import { createRoot } from 'react-dom/client'  

import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)  //  create a react root connect react root to dom
   