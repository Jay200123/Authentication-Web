import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import { MainLayout } from "@layouts";
import { 
  ProtectedRoutes, 
  PageWrapper
} from "@components";
import { 
  Home,
  SignIn, 
  SignUp, 
  ProtectedPage, 
  NotFound
} from "@pages";

/**
 * @description This is the main App component that sets up the React Router for the application.
 * The createBrowserRouter function is used to create a router that uses the HTML5 history API to keep the UI in sync with the URL.
 * The createRoutesFromElements function is used to create routes from React elements, but in this case, no routes are defined.
 * The RouterProvider component is used to provide the router to the application, allowing the use of React Router features such as navigation and route matching.
 * The RouterProvider is used to provide the router to the application.
 * The PageWrapper component is used to wrap the pages to provide a consistent layout and animation for page transitions.
 * The ProtectedRoutes component is used to protect certain routes that require authentication.
 */
const Router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      {/* Public Layouts */}
      <Route element={<MainLayout />}>
        {/* Public Routes */}
        <Route
          index="/"
          element={
            <PageWrapper>
              <Home />
            </PageWrapper>
          }
        />

        <Route
          path="/signin"
          element={
            <PageWrapper>
              <SignIn />
            </PageWrapper>
          }
        />

        <Route
          path="/signup"
          element={
            <PageWrapper>
              <SignUp />
            </PageWrapper>
          }
        />

        {/* Protected Routes */}
        <Route
          path="/profile"
          element={
            <ProtectedRoutes>
              <ProtectedPage />
            </ProtectedRoutes>
          }
        />
      </Route>

      {/* Catch-all Route for Not Found */}
      <Route path="*" element={<NotFound />} />
    </Route>
  )
);

export default Router;
