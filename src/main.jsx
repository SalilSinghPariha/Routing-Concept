import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app'
import {BrowserRouter} from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

// Here above we have used BrowserRouter to wrap the App component. 
// This is necessary for enabling routing in our React application. 
// The BrowserRouter component provides the routing context to the entire application,
// allowing us to use features like Link, Route, and Switch for navigation between 
// different pages or components.
// this will provide link and navigation functionality to the entire application, 
// enabling us to create a multi-page experience 
// within a single-page application (SPA) architecture.