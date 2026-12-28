import Link from 'next/link';
import Layout from '../components/layout'
import { BsGithub, BsLinkedin } from "react-icons/bs"
import data from '../data/data'
import Image from 'next/image'
import proimg1 from '../media/hydrodamsapp.jpg'
import proimg2 from '../media/epdata-thumbnail.png'
import proimg6 from '../media/Placeholder.png'
import group1 from '../media/GroupLight.png'
import GroupDark from '../media/GroupDark.png'
import { useTheme } from '../context/ThemeProvider'
import proimg3 from '../media/movies-preview.png'
import proimg4 from '../media/SnakeGameplay.png'
import proimg5 from '../media/WhaleGameplay.png'
import Sidebar from '@/components/sidebar';


const Home = () => {
    const projectImage = { proimg1, proimg2, group1, proimg3, proimg4, proimg5, proimg6 }
    const { isDarkMode, toggleTheme } = useTheme()

    return (
        <Layout>
            <div className={`flex flex-col md:flex-row min-h-screen ${isDarkMode ? 'background-dark' : 'background-light'}`}>
                <section className={`flex p-10 py-10 gap-3 justify-between w-full md:w-64 md:shrink-0 ${isDarkMode ? 'background-dark' : 'background-light'}`}>
                    <div className='flex flex-col'>
                        <h1 className='font-sans font-normal pb-2 lg:text-xl md:text-xl sm:text-md text-black dark:text-white'>
                            I&#39;m <span className='text-gradient bg-clip-text text-transparent font-bold'>Jocelyn Tang</span>
                        </h1>
                        <h1 className='font-sans font-normal pb-5 lg:text-base md:text-sm sm:text-xs text-black dark:text-white'>
                            GIS Data Analyst and Web Developer
                        </h1>
                        <p className='font-sans lg:text-base md:text-sm sm:text-xs text-black dark:text-white'>
                            Passionate about software development for AEC & climate solutions.
                        </p>
                        <div className='flex gap-4'>
                            <Sidebar />
                        </div>
                    </div>
                </section>
                <section className='grid bg-gray-light dark:bg-gray-dark p-10 xs:grid-cols-1 lg:grid-cols-2 gap-8 content-center justify-items-center rounded-3xl'>
                    {data.Projects.map(project => (
                        <div key={`${project.name}1`} className='relative overflow-hidden'>
                            <div key={`${project.name}2`} className='relative aspect-w-16 aspect-h-9'>
                                <Image src={projectImage[project.thumbnail]} alt={project.name} className='rectangle shadow-md opacity-100 hover:opacity-30 transition duration-300' priority />
                            </div>
                            <div key={`${project.name}3`} className='absolute top-0 left-0 w-full rectangle overflow-hidden shadow-md opacity-0 hover:opacity-70 transition duration-300 bg-gray-dark  flex justify-center items-center px-6'>
                                <div key={`${project.name}4`} className='text-center'>
                                    <Link href={project.internal}>
                                        <p className='font-roboto-bold font-bold pb-3 text-gray-light'>{project.name}</p>
                                    </Link>
                                    <Link href={project.link} className='p-3 text-sm text-gradient bg-clip-text text-transparent'>Link</Link>
                                    <Link href={project.github} className='p-3 text-sm text-gradient bg-clip-text text-transparent'>Github</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </section>
            </div>
        </Layout>
    )
}

export default Home;
