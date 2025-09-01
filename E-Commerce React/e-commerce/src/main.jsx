import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Login from './Pages/Login.jsx'
import Register from './Pages/Register.jsx'
import Home2 from './Pages/Home2.jsx'
import Home3 from './Pages/Home3.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element : <App/>,
    children : [
      { index : true, element : <Home /> },
      { path : 'login', element : <Login /> },
      { path : 'register', element : <Register /> },
      { path : 'home2', element : <Home2/> },
      { path : 'home3', element : <Home3/> },
    ]
  }
])

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
