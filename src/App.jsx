import { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import AppLayout from "./layout/AppLayout";

// Route-level code splitting: each page is downloaded only when visited
const Blog = lazy(() => import("./pages/Blog"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const Volunteer = lazy(() => import("./pages/Volunteer"));
const Sponsor = lazy(() => import("./pages/Sponsor"));
const Contact = lazy(() => import("./pages/Contact"));
const EventDetailPage = lazy(() => import("./pages/EventDetailPage"));
const EventsPage = lazy(() =>
  import("./pages/EventsPage").then((m) => ({ default: m.EventsPage }))
);
const BlogPostDetails = lazy(() => import("./pages/BlogPostPage"));
const LifestylePage = lazy(() => import("./pages/LifestylePage"));

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "blogs", element: <Blog /> },
      { path: "about", element: <AboutPage /> },
      { path: "lifestyle", element: <LifestylePage /> },
      { path: "volunteer", element: <Volunteer /> },
      { path: "sponsor", element: <Sponsor /> },
      { path: "contact", element: <Contact /> },
      { path: "event-details/:slug", element: <EventDetailPage /> },
      { path: "/events", element: <EventsPage /> },
      { path: "/blog/:id", element: <BlogPostDetails /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
