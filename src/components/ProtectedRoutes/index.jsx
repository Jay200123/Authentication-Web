import { Navigate } from "react-router-dom";
import { useStore } from "@state";

export default function ProtectedRoutes({ children }) {
  const { auth } = useStore();

  /**
   * @description This component checks if the user is authenticated.
   * If the user is not authenticated, it redirects them to the sign-in page.
   * If the user is authenticated, it renders the children components.
   * @param {Object} props - The props object containing children components.
   * @returns {JSX.Element} - The children components or a redirect to the sign-in page.
   * @example
   * <ProtectedRoutes>
   *  <Dashboard />
   * </ProtectedRoutes>
   */
  if (!auth?.user || !auth?.token) {
    return <Navigate to="/signin" />;
  }

  return <>{children}</>;
}
