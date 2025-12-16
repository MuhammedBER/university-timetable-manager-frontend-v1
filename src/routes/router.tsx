import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "@/layouts/layout";
import HomePage from "@/dashbord/home-page";
import ProfessorsPage from "@/dashbord/professors-page";
import CoursesPage from "@/dashbord/courses-page";
import FieldsPage from "@/dashbord/fields-page";
import RoomsPage from "@/dashbord/rooms-page";
import ErrorPage from "@/components/ErrorPage";
import LoginPage from "@/auth/LoginPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/dashboard",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "professors", element: <ProfessorsPage /> },
      { path: "courses", element: <CoursesPage /> },
      { path: "fields", element: <FieldsPage /> },
      { path: "rooms", element: <RoomsPage /> },
    ],
  },
]);
