import { createBrowserRouter } from "react-router-dom";
import Landing from "../src/components/home/Landing";
import Appbar from "../src/components/home/AppBar";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Landing />,
    children: [   ],
  },
  {
    path: "verification",
    element: <Appbar />,
  }
]);
export default router;

