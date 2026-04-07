import { createBrowserRouter } from "react-router-dom";
import CardPage from "../pages/CardPage/CardPage";
import MyCardPage from "../pages/MyCardPage/MyCardPage";

const Router = createBrowserRouter([
  {
    path: "/",
    element: <CardPage />,
  },
  {
    path: "/my-card",
    element: <MyCardPage />,
  },
]);

export default Router;
