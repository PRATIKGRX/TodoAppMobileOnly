import { createBrowserRouter } from "react-router-dom"
import Home from "../pages/Home"
import LoginPage from "../pages/LoginPage"
const Router = createBrowserRouter([
  {
    path:'/',
    element:<Home/>,
  },
  {
    path:'/login',
    element:<LoginPage/>,
  }
])

export default Router