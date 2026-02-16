import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "@/components/layout/main-layout";
import ComponentsPage from "@/pages/components-page";
import Home from "@/pages/home-page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "components",
        element: <ComponentsPage />,
      },
    ],
  },
]);
