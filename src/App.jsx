import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import AppLayout from "./layout/AppLayout";


const router = createBrowserRouter([
  {
    element: <AppLayout/>,
    children: [
      {
        path: "/",
        element: <Home />,
      },
    ]
  }
])



export default function App() {
  return (
   <RouterProvider router={router} />
  )
}
