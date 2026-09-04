
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import "../node_modules/@fortawesome/fontawesome-free/css/all.min.css"
import About from './Components/About/About'
import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home'
import Contact from './Components/Contact/Contact'
import NotFound from './Components/NotFound/NotFound'
import Portfolio from './Components/Portfolio/Portfolio'

let router =createBrowserRouter([
  {path:"",element:<Layout/>,children:[
    {index:true,element:<Home/>},
{path:"about",element:<About/>},
{path:"portfolio",element:<Portfolio/>},
{path:"home",element:<Home/>},
{path:"contact",element:<Contact/>},
{path:"*",element:<NotFound/>},

  ] }
  
])
function App() {


  return (
    <>
       <RouterProvider router={router}  />
 
    </>
  )
}

export default App
