import { Outlet, useLocation } from "react-router-dom";
import { Navbar, Footer } from "@components";
import { useStore } from "@state";
import { AnimatePresence } from "motion/react";

/**
 *
 * @returns {JSX.Element}
 * @description Main layout component that renders the main content area.
 * This component uses React Router's Outlet to render child routes.
 * It can be used to wrap the main content of the application.
 * It is typically used in conjunction with a router to define the main structure of the app.
 * It provides a consistent layout for all pages that use this layout.
 * The Outlet component is a placeholder that will be replaced by the content of the child routes.
 * This allows for a clean separation of layout and content, making it easier to manage the overall structure of the application.
 * The `location.pathname` is used as a key for the child route container, ensuring that the AnimatePresence component properly animates route transitions when the pathname changes.
 * This helps React identify when the route has changed and triggers exit/enter animations for the child components.
 * @component
 * @returns {JSX.Element} The main layout structure with navigation, routed content, and footer.
 */
export default function MainLayout() {
  const { isDarkMode } = useStore();
  const location = useLocation();

  return (
    <>
      <AnimatePresence mode="wait">
        <main
          className={`flex flex-col justify-between min-h-screen min-w-screen ${
            isDarkMode ? "bg-black" : "bg-white"
          } ${
            isDarkMode ? "text-white" : "text-black"
          } transition-all duration-500 overflow-x-hidden`}
        >
          <Navbar />
          <div key={location.pathname}>
            <Outlet />
          </div>
          <Footer />
        </main>
      </AnimatePresence>
    </>
  );
}
