import React from 'react'

import Navbar from '../NavBar/Navbar'
import Footer from '../Footer/Footer'
import Underfooter from '../UnderFooter/Underfooter'
import { Outlet } from 'react-router-dom'

export default function Layout() {
    return <>
        <Navbar />
        <Outlet></Outlet>
        <Footer />
        <Underfooter />
    </>
}
