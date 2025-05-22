import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.jsx'
import { RouterProvider,
} from "react-router";
import router from './routes/Routes.jsx';
import AuthProvider from './provider/AuthProvider.jsx';
import ThimeProvider from './components/ThimeProvider.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
 
 <ThimeProvider>
     <AuthProvider>
      <RouterProvider router={router}/>
    </AuthProvider>
 </ThimeProvider>
  
  </StrictMode>,
)
