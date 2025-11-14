import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Root from './Layouts/Root';
import Home from './Components/Home';
import Learning from './Components/Learning';
import Tutorials from './Components/Tutorials';
import About from './Components/About';
import Register from './Components/Register';
import AuthProvider from './Providers/AuthProvider';
import Login from './Components/Login';
import PrivateRoute from './Routes/PrivateRoute';
import Profile from './Components/Profile';
import Welcome from './Components/Welcome';
import LessonCard from './Learning/LessonCard';
// import Ca from './Learning/Ca';
// import Lesson from './Components/Lesson';
// import Navbar from './Components/Navbar';
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        path: '/',
        element: <Home></Home>,
      },
      {
        path: 'learning',
        element: <Learning></Learning>,
        loader: () => fetch('/Categories.json'),
        children:[
          {
            path: '/learning/category/:category',
            element: <LessonCard></LessonCard>
          }
        ]
      },
      {
        path: 'tutorials',
        element: <Tutorials></Tutorials>
      },
      {
        path: 'about',
        element: <About></About>
      },
      {
        path: 'register',
        element: <Register></Register>
      },
      {
        path: 'login',
        element: <Login></Login>
      },

      {
        path: 'profile',
        element: <PrivateRoute><Profile></Profile></PrivateRoute>
      },
      {
        path: 'welcome',
        element: <PrivateRoute><Welcome></Welcome></PrivateRoute>
      },
      
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
