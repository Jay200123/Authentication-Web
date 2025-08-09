import { RouterProvider } from "react-router-dom";
import Router from "@router";

function App() {
  /**
   * @description This is the main App component that sets up the React Router for the application.
   * Here, we are using the RouterProvider component to provide the router to the application.
   * The RouterProvider is used to provide the router to the application, allowing the use of React Router features such as navigation and route matching.
   */
  return (
    <>
      <RouterProvider router={Router}></RouterProvider>
    </>
  );
}

export default App;
