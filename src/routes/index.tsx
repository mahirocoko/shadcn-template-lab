import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "@/components/layout/main-layout";
import Home from "@/pages/Home";
import ComponentsPage from "@/pages/components-page";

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
