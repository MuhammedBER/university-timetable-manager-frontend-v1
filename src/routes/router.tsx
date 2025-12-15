import { createBrowserRouter } from "react-router-dom";
import Layout from "@/layouts/layout";
import HomePage from "@/dashbord/home-page";
import ProfessorsPage from "@/dashbord/professors-page";
import CoursesPage from "@/dashbord/courses-page";
import FieldsPage from "@/dashbord/fields-page";
import RoomsPage from "@/dashbord/rooms-page";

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
]);
