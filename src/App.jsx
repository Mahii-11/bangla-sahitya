import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import AppLayout from "./layout/AppLayout";
import Blog from "./pages/Blog";
import AboutPage from "./pages/AboutPage";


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
      }
    ]
  }
])



export default function App() {
  return (
   <RouterProvider router={router} />
  )
}
