import React from "react"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from './pages/Layout'
import Services from './pages/Services'
import Home_page from "./pages/Home"
import Error from "./pages/ErrorPage"
import Products  from "./pages/Products"
const router = createBrowserRouter([

  {

    path: '/',
    element: <Layout />,
    children: [


      {
        path: '/Home',
        element: <Home_page />
      },

      {


        path: '/Services',
        element: <Services />
      },

      {

        path : '/Products',
        element:<Products />
      }






    ]

  },

  {

    path: '*',
    element: <Error />
  }



])




const App = () => {
  return (
    <RouterProvider router={router} />
  )
}


export default App