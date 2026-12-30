import Link from 'next/link'
import Layout from '../components/layout'
import { BsGithub, BsLinkedin } from "react-icons/bs"
import ProjectGrid from '@/components/grid'
import { useTheme } from '../context/ThemeProvider'


const Home = () => {
     const { isDarkMode, toggleTheme } = useTheme()

    return (
        <Layout>
            <div>
                <div className={`flex p-20 ${isDarkMode ? 'circular-gradient-dark' : 'circular-gradient-light'}`}>
                    <div className='flex flex-col justify-center center-content'>
                        <h1 className='font-sans font-normal lg:text-4xl pb-3 md:text-2xl sm:text-lg text-black dark:text-white'>Hi,</h1>
                        <h1 className='font-sans font-normal lg:text-4xl pb-3 md:text-2xl sm:text-lg text-black dark:text-white'>
                            I&#39;m <span className='text-gradient bg-clip-text text-transparent font-bold'>Jocelyn Tang</span>, a GIS Data Analyst and Web Developer
                        </h1>
                        <p className='font-mono lg:text-base py-3 md:text-sm sm:text-xs text-black dark:text-white'>
                            Passionate about software development for AEC & climate solutions.
                        </p>
                        <Link href='/about' className='font-roboto-bold font-bold lg:text-lg py-3 text-black dark:text-white hover:text-gradient md:text-sm sm:text-xs'>About me</Link>
                        <div className='flex gap-4'>
                            <Link href='https://github.com/JoT8ng/'>
                                <BsGithub className='w-5 h-5 text-black dark:text-white' />
                            </Link>
                            <Link href='https://www.linkedin.com/in/jocelyntang/'>
                                <BsLinkedin className='w-5 h-5 text-black dark:text-white hover:text-salmon-100' />
                            </Link>
                        </div>
                    </div>
                </div>
                <div>
                    <ProjectGrid />
                </div>
            </div>
        </Layout>
    )
}

export default Home;
