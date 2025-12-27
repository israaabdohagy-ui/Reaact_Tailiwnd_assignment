import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom';
export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const navLinkClass = ({ isActive }) =>
        `mx-3 block rounded-[10px] px-2 py-1 text-lg font-bold text-white transition-colors ${
            isActive ? 'bg-[#1abc9c]' : ''
        }`;

    return <>
        <nav className="bg-[#2C3E50]">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-4 py-4">
                <Link className="text-[1.75rem] font-bold uppercase text-white" to={'/'}>start framework</Link>
                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    className="inline-flex items-center justify-center rounded-md p-2 text-white lg:hidden"
                    aria-controls="navbarSupportedContent"
                    aria-expanded={isOpen}
                    aria-label="Toggle navigation"
                >
                    <span className="sr-only">Toggle navigation</span>
                    <span className="block h-0.5 w-6 bg-white"></span>
                    <span className="mt-1.5 block h-0.5 w-6 bg-white"></span>
                    <span className="mt-1.5 block h-0.5 w-6 bg-white"></span>
                </button>
                <div
                    className={`w-full lg:flex lg:w-auto ${isOpen ? 'block' : 'hidden'}`}
                    id="navbarSupportedContent"
                >
                    <ul className="mt-3 flex flex-col text-white lg:ml-auto lg:mt-0 lg:flex-row lg:items-center">
                        <li className="py-1 lg:py-0">
                            <NavLink className={navLinkClass} aria-current="page" to={'/about'}>About</NavLink>
                        </li>
                        <li className="py-1 lg:py-0">
                            <NavLink className={navLinkClass} to={'/Portfolio'}>Portfolio</NavLink>
                        </li>
                        <li className="py-1 lg:py-0">
                            <NavLink className={navLinkClass} to={'/Contact'}>Contact</NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    </>
}
