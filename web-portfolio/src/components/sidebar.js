import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router';
import { BsGithub, BsLinkedin, BsSunFill } from "react-icons/bs"
import { IoIosMenu, IoMdClose } from "react-icons/io"
import Image from 'next/image'
import logo from '../media/JTDesignLogoCombined.png'
import darklogo from '../media/JTDesignLogoCombinedDARK.png'
import { useTheme } from '../context/ThemeProvider'


const Sidebar = () => {
    const router = useRouter()
    const [menuClick, setMenuClick] = useState(false)
    const { isDarkMode, toggleTheme } = useTheme()

    const handleClick = () => {
    	setMenuClick(!menuClick);
    }

    return(
        <nav>
            <div className='flex'>
                <div className='hidden md:flex md:static md:flex-1 sm:hidden'>
                    <ul className='flex flex-col gap-5'>
                        <li>
                            <Link href='/projects' className={`font-sans font-normal text-sm text-black dark:text-white hover:text-gradient ${router.pathname === '/' ? 'text-gradient' : ''}`}>Projects</Link>
                        </li>
                        <li>
                            <Link href='/about' className={`${router.pathname === '/about' ? 'text-gradient' : ''} font-sans font-normal text-sm text-black dark:text-white hover:text-gradient`}>About</Link>
                        </li>
                        <li>
                            <div className='flex gap-4'>
                                <Link href='https://github.com/JoT8ng/'>
                                    <BsGithub className='w-5 h-5 text-black dark:text-white hover:text-salmon-100' />
                                </Link>
                                <Link href='https://www.linkedin.com/in/jocelyntang/'>
                                    <BsLinkedin className='w-5 h-5 text-black dark:text-white hover:text-salmon-100' />
                                </Link>
                                <button onClick={toggleTheme}>
                                    <BsSunFill className='text-black dark:text-white' />
                                </button>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Sidebar;
