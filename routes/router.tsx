import { createBrowserRouter } from "react-router-dom";
import Landing from "../src/components/landingLayout/Landing.tsx";
import Appbar from "../src/components/landingLayout/AppBar.tsx";
import VerificationLayout from "../src/components/verificationLayout/VerificationLayout.tsx";
import Nav from "../src/components/Nav/Nav.tsx";
import VerificationContextProvider from "../store/UI-contexts/verificationContext.tsx";
import LandingContextProvider from "../store/UI-contexts/landingContext.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <> 
    <LandingContextProvider> 
    <Appbar  isActive={true} />
    <Landing />
    </LandingContextProvider>
    </> ,
    children: [   ],
  },
  {
    path: "verification",
    element: <> 
     <Appbar />
     <VerificationContextProvider>
          <VerificationLayout />
       </VerificationContextProvider>
    </>,
  },
  {
    path: "nav",
    element:<>
     <Nav />
    </>
  }
]);
export default router;

