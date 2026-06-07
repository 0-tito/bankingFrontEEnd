import { createBrowserRouter } from "react-router-dom";
import Landing from "../src/components/landingPage/Landing.tsx";
import VerificationLayout from "../src/components/verificationLayout/VerificationLayout.tsx";
import LandingLayout from "../src/components/layouts/LandingLayout.tsx";
import HomeLayout from "../src/components/layouts/HomeLayout.tsx";
import Home from "../src/components/Home/Home.tsx";
import ApplicationPortal from "../src/components/applicationPorter/ApplicationPortal.tsx";
import ApplicationPortalContextPorvider from "../store/UI-contexts/ApplicationPortalContext.jsx";
import AccountGuide from "../src/components/accountGuide/AccountGuide.tsx";
import CheckingAccountForm from "../src/components/CreateAccount/CheckingAccountForm.tsx";
import CreateBankAccountContextPorvider from "../store/UI-contexts/CreateBankAccountContext.tsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <>
      <LandingLayout />
    </>,
    children: [
      {
        index: true,
        element: <Landing />,
      },
      {
        path: "verification",
        element: (
          <VerificationLayout />
        ),
      },
    ],
  },


  {
    path: "home",
    element: <HomeLayout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "applicationPortal",
        element: <ApplicationPortalContextPorvider>
          <ApplicationPortal />
        </ApplicationPortalContextPorvider>
      },
      {
        path: "accountGuide",
        element: <AccountGuide />,
        children: [
          {
            path: "checkingAccountForm",
            element: <CreateBankAccountContextPorvider>
              <CheckingAccountForm />
            </CreateBankAccountContextPorvider>
          }
        ]
      },
    ]
  }

]);
export default router;