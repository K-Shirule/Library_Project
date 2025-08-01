import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import router from './routers/router';
//import App from './App.jsx'
import './index.css'
import { RouterProvider } from 'react-router-dom';
import { UserProvider } from './utils/UserContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider> {/*for the user state*/}
      <RouterProvider router={router} />
    </UserProvider>
  </StrictMode>,
)
