import { createBrowserRouter } from "react-router";

import Home from "./pages/Home";
import Details from "./pages/Details";
import Error from "./pages/Error";
import Layout from "./layout";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/detalhes/:id",
        element: <Details />,
      },
      {
        path: "*",
        element: <Error />,
      },
    ],
  },
]);

export default router;
