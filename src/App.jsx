import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "./App.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "./pages/Homepage";
import FrontOffice from './components/layouts/FrontOffice';
import ErrorPage from './pages/ErrorPage';
import Signup from './pages/auth/Signup';
import Login from './pages/auth/Login';
import { AuthProvider } from './contexts/AuthProvider'
import Menu from './pages/Menu';
import HomepageBO from './pages/HomepageBO';
import BackOffice from './components/layouts/BackOffice';
import ProtectedRoute from './components/layouts/ProtectedRoute';
import Manager from './pages/Manager';

const routes = createBrowserRouter([
  {
    path: "/", element: <FrontOffice />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <Homepage /> },
      { path: "/register", element: <Signup /> },
      { path: "/login", element: <Login /> },
      {
        element: <ProtectedRoute allowedRoles={["customer"]} />,
        children: [
          { path: "/menu", element: <Menu /> },
        ]
      }
    ]
  },

  {
    path: "/management", element: <BackOffice />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/management/homepage", element: <HomepageBO /> },
      { path: "/management", element: <HomepageBO /> },
      {
        element: <ProtectedRoute allowedRoles={["admin"]} />,
        children: [
          { path: "/management/add-meals", element: <Manager /> },
        ]
      }
    ]
  }
]);

function App() {
  return (
    <div>
      <AuthProvider>
        <RouterProvider router={routes} />
      </AuthProvider>
    </div>
  );
}

export default App;