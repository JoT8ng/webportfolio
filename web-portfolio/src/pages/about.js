import Layout from '../components/layout'
import Image from 'next/image'
import profile from '../media/profile.jpg'


const About = () => {
    return (
        <Layout>
            <div className='bg-gray-light dark:bg-gray-dark p-20 justify-between gap-8'>
                <div className='md:flex'>
                    <div>
                        <Image src={profile} alt='profile' className='w-[800px]' />
                    </div>
                    <div className='md:pl-8'>
                        <h1 className='font-sans font-bold text-black dark:text-white text-3xl pb-8 pt-8'>About Me</h1>
                        <p className='font-sans text-sm text-black dark:text-white pb-3 text-justify'>
                            Hi! I&#39;m Jocelyn, a GIS Data Analyst at Ratio.City a division of Esri Canada with a background from architecture.
                        </p>
                        <p className='font-sans text-sm text-black dark:text-white pb-3 text-justify'>
                            During my studies I learned GIS and remote sensing, applying them to projects analyzing urban patterns 
                            and engaging in humanitarian efforts. My interest in working with geospatial data and desire to create 
                            GIS web applications ignited an interest in programming. My journey into tech began with automating tasks 
                            and creating software to improve efficiency in my architectural work. I discovered a passion for developing 
                            software for the AEC industry to tackle real-world problems and the climate crises.
                        </p>
                        <p className='font-sans text-sm text-black dark:text-white pb-3 text-justify'>
                            I have a keen interest in creating data visualizations, particularly using geospatial data. My experience 
                            includes developing GIS web applications for climate advocacy work with an NGO, where I leveraged geospatial 
                            data to drive impactful projects.
                        </p>
                        <p className='font-sans text-sm text-black dark:text-white pb-3 text-justify'>
                            Some of the skills I can bring are: complex problem solving, project management, graphic design, software 
                            proficiency, team collaboration, synthesizing complex information, critical thinking, and communication and 
                            presentation skills.
                        </p>
                        <p className='font-sans text-sm text-black dark:text-white pb-3 text-justify pb-8'>
                            I am committed to continuous learning and mastering new technologies to develop innovative solutions. I am 
                            excited about the opportunity to bring my unique blend of GIS, architecture, and software development skills.
                        </p>
                        <h1 className='font-sans font-bold text-black dark:text-white text-3xl pb-8'>Skills</h1>
                        <h2 className='font-sans font-bold text-black dark:text-white text-2xl pb-3'>Programming Languages</h2>
                        <p className='font-sans text-sm text-black dark:text-white pb-3 text-justify'>
                            Python, JavaScript, TypeScript, Java, HTML5, CSS3, React, SQL, R, Arcade, ArcPy, ArcGIS API for Python
                        </p>
                        <h2 className='font-sans font-bold text-black dark:text-white text-2xl pb-3'>GIS Tech</h2>
                        <p className='font-sans text-sm text-black dark:text-white pb-3 text-justify'>
                            ArcGIS Pro, QGIS, ArcGIS Online, ArcGIS Experience Builder, ArcGIS Dashboards, ArcGIS StoryMaps, Survey123, Adobe Illustrator, Adobe Photoshop, Adobe InDesign
                        </p>
                        <h2 className='font-sans font-bold text-black dark:text-white text-2xl pb-3'>General Tech</h2>
                        <p className='font-sans text-sm text-black dark:text-white pb-3 text-justify'>
                            Flask, React, NextJS, Tailwind, Express, NodeJS, MongoDB, PostGresSQL, SQLAlchemy, Jest, Cypress, Redux, Springboot, Web Protege
                            Powershell, Ubuntu
                        </p>
                        <h2 className='font-sans font-bold text-black dark:text-white text-2xl pb-3'>Tech Tools</h2>
                        <p className='font-sans text-sm text-black dark:text-white pb-3 text-justify'>
                            Figma, Git, Postman, Tableau
                        </p>
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default About;
