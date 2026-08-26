import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import AppLayout from "./layout/AppLayout";
import Blog from "./pages/Blog";
import AboutPage from "./pages/AboutPage";
import  Volunteer  from "./pages/Volunteer";
import Sponsor from "./pages/Sponsor";
import Contact from "./pages/Contact";


const router = createBrowserRouter([
  {
    element: <AppLayout/>,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "blogs",
        element: <Blog />
      },
      {
        path: "about",
        element: <AboutPage />
      },

      {
        path: "volunteer",
        element: <Volunteer />
      }, 

      {
        path: "sponsor",
        element: <Sponsor />
      },

      {
        path: "contact", 
        element: <Contact />
      }
    ]
  }
])



export default function App() {
  return (
   <RouterProvider router={router} />
  )
}
