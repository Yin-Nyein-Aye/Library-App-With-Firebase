import { createBrowserRouter, RouterProvider,Navigate} from 'react-router'
import Home from '../pages/Home';
import Layout from '../pages/Layout';
import BookForm from '../pages/BookForm';
import Search from '../pages/Search';
import BookDetails from '../pages/BookDetails';
import Register from '../pages/Register';
import Login from '../pages/Login';
import { useContext } from 'react';
import { AuthContext } from '../contexts/authContext';

export default function index() {
    let {authReady,user} = useContext(AuthContext);
    const isAuthenticated = Boolean(user)

    const router = new createBrowserRouter([
        {
            path : '/',
            element : <Layout />,
            children : [
                {
                    path : '/home',
                    element : isAuthenticated ? <Home /> : <Navigate to="/login" />
                },
                {
                    path : '/create',
                    element : isAuthenticated ? <BookForm /> : <Navigate to="/login" />
                },
                {
                    path : '/edit/:id',
                    element : isAuthenticated ? <BookForm /> : <Navigate to="/login" />
                },
                {
                    path : '/search',
                    element : isAuthenticated ? <Search /> : <Navigate to="/login" />
                },
                {
                    path : '/books/:id',
                    element : isAuthenticated ? <BookDetails /> : <Navigate to="/login" />
                },
                {
                    path : '/register',
                    element : !isAuthenticated ? <Register /> : <Navigate to="/home" />
                },
                {
                    path : '/login',
                    element : !isAuthenticated ? <Login /> : <Navigate to="/home" />
                }
            ]
        },
    ]);

    return (
        authReady && <RouterProvider router={router} />
    )
}