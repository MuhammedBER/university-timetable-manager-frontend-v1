import { createBrowserRouter } from "react-router-dom";
import Layout from "@/layouts/layout";
import HomePage from "@/pages/dashbord/home-page";
import ProfessorsPage from "@/pages/dashbord/professors-page";
import CoursesPage from "@/pages/dashbord/courses-page";
import FieldsPage from "@/pages/dashbord/fields-page";
import RoomsPage from "@/pages/dashbord/rooms-page";
import LoginPage from "@/pages/login-page";

export const router = createBrowserRouter([
  {
    path: "dashbord/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> , },
      { path: "professors", element: <ProfessorsPage /> },
      { path: "courses", element: <CoursesPage /> },
      { path: "fields", element: <FieldsPage /> },
      { path: "rooms", element: <RoomsPage /> },
    ],
  },
  {
    path: "login",
    element: <LoginPage/>
  }
]);
