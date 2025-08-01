//all the routes for the app
import {createBrowserRouter} from "react-router-dom";
import App from "../App";
import Home from "../pages/home/home";
import Login from "../components/login";
import Books from "../pages/books";
import Registration from "../components/register";
import BookDetail from "../pages/bookDetail";
import MyBooks from "../pages/myBooks";
import ViewBook from "../pages/viewBook";
import MyInfo from "../pages/myInfo";
import LibrarianPanel from "../pages/librarianPanel";
import AdminPanel from "../pages/adminPanel";
import ProtectedRoute from "../utils/protectedRoutes";
import Unauthorized from "../pages/unauthorized";
const router = createBrowserRouter([
    {
      path: "/",
      element: <App/>,
      children: [
        {
          path: "/",
          element: <Home/>,
        },
        {
          path: "/books",
          element: <Books/>,
        },
        {
          path: "/login",
          element: <Login/>
        },
        {
          path: "/register",
          element: <Registration/>
        },
        {
          path: "/books/book",
          element: <BookDetail/>
        },
        {
          path: "/myBooks",
          element: <MyBooks/>
        },
        {
          path: "/myBooks/viewBook",
          element: <ViewBook/>
        },
        {
          path: "/myInfo",
          element: <MyInfo/>
        },
        //protected routes
        {
          path: "/librarianPanel",
          element:
            <ProtectedRoute required_role="Librarian">
                <LibrarianPanel/>
            </ProtectedRoute>
        },
        {
            path: "/adminPanel",
            element: 
            <ProtectedRoute required_role="Admin">
                <AdminPanel/>
            </ProtectedRoute>
        },
        {
            path: '/unauthorized',
            element: <Unauthorized/>
        }
      ]
    },
  ]);

  export default router;