import React from 'react'

import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'

import Home from '../pages/Hero/Home'
import About from '../pages/About'
import Work from '../pages/Work'
import Contact from '../pages/Contact'
import UtilityPages from '../pages/UtilityPages'
import Terms from '../pages/Terms'
import Licensing from '../pages/Licensing'
import PageNotFound from '../pages/PageNotFound'

const MainRoutes = () => {

    const router = createBrowserRouter([
        {
            path: "/",
            element: <Home />,
        },
        {
            path: "/work",
            element: <Work />,
        },
        {
            path: "/about",
            element: <About />
        },
        {
            path: "/contact",
            element: <Contact />
        },
        {
            path: "/utility-pages",
            element: <UtilityPages />
        },
        {
            path: "/terms",
            element: <Terms />
        },
        {
            path: "/licensing",
            element: <Licensing />
        },
        {
            path: "/404",
            element: <PageNotFound />
        },
    ])

    return (
        <RouterProvider router={router} />
    )
}

export default MainRoutes