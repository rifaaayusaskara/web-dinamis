import { createBrowserRouter, Outlet } from "react-router";
import Navigation from "./components/Navigation";
import {
    About,
    ContactUs,
    Gallery,
    Home,
    NotFound,
    Profile
} from './pages';

const Layout = () => {
    return (
        <div className="min-h-screen min-w-screen">
            <Navigation />
            <Outlet />
        </div>

    )
}

export const routes = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            { index: true, element: <Home /> },
            { path: '/about', element: <About /> },
            { path: '/contact-us', element: <ContactUs /> },
            { path: '/profile', element: <Profile /> },
            { path: '/gallery', element: < Gallery /> },
            { path: '*', element: <NotFound /> },
        ],
    },
])