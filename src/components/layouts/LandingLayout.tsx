import { Outlet } from "react-router-dom";
import Appbar from "../landingPage/AppBar";
import LandingContextProvider from "../../../store/UI-contexts/landingContext";
import VerificationContextProvider from "../../../store/UI-contexts/verificationContext";

export default function LandingLayout() {
  return (
    <LandingContextProvider>
    <VerificationContextProvider>
    <Appbar  isActive={true} />
      <Outlet />  {/* Only this part changes */}
      </VerificationContextProvider>
    </LandingContextProvider>
  );
}