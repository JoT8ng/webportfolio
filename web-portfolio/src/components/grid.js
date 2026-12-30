import { useState } from 'react'
import Link from 'next/link'
import data from '../data/data'
import Image from 'next/image'
import proimg1 from '../media/hydrodamsapp.jpg'
import proimg2 from '../media/epdata-thumbnail.png'
import group1 from '../media/GroupLight.png'
import proimg3 from '../media/movies-preview.png'
import proimg4 from '../media/SnakeGameplay.png'
import proimg5 from '../media/WhaleGameplay.png'
import proimg6 from '../media/zoningnlp-preview.png'
import proimg7 from '../media/arcpy-preview.png'
import proimg8 from '../media/googeocode-preview.png'
import gisimg2 from '../media/Inga3DamMap_LargeWHITE-01.jpg'
import gisimg3 from '../media/JocelynTang_Sample.jpg'
import gisimg4 from '../media/vandeforest-preview.jpg'
import gisimg1 from '../media/nile-preview.png'

const categories = [
    "All",
    "GIS & Mapping",
    "Web Development",
    "Data Engineering & Automation",
    "AI & NLP",
    "Hackathon"
]

const ProjectGrid = () => {
    const projectImage = { proimg1, proimg2, group1, proimg3, proimg4, proimg5, proimg6, proimg7, proimg8, gisimg1, gisimg2, gisimg3, gisimg4 }

    const [activeCategory, setActiveCategory] = useState("All")

    const filteredProjects = data.Projects.filter(project =>
        activeCategory === "All" || project.categories.includes(activeCategory)
    )

    return (
        <div className="bg-gray-light dark:bg-gray-dark">
            <div className="flex flex-wrap gap-3 mb-8 bg-gray-white dark:bg-gray-dark px-20">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-4 py-2 rounded-full text-sm border border-[rgb(255,96,98)] transition-colors duration-200 ${
                            activeCategory === category
                                ? 'bg-text-gradient text-black dark:bg-text-graident dark:text-white'
                                : 'bg-gray-light text-gray-700 dark:bg-gray-dark dark:text-gray-200 hover:bg-text-gradient dark:hover:bg-text-gradient'
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>
            <div className="px-20 pb-20 bg-gray-light dark:bg-gray-dark grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">

                {filteredProjects.map(project => (

                    <div
                        key={project.name}
                        className="group flex flex-col
                        rounded-md bg-white dark:bg-gray-mid shadow-md p-4
                        transition-transform duration-300 ease-in-out
                        hover:scale-105 hover:z-10
                        cursor-pointer"
                    >

                        <Link href={project.internal}
                            className="relative aspect-square overflow-hidden rounded-md">

                            <Image
                                src={projectImage[project.thumbnail]}
                                alt={project.name}
                                fill
                                className="object-cover shadow-md"
                            />

                        </Link>

                        <div className="pt-4">

                            <Link href={project.internal}>
                                <h2 className="font-roboto-bold font-bold
                                    text-lg text-black dark:text-white
                                    hover:text-gradient">
                                    {project.name}
                                </h2>
                            </Link>

                            <p className="font-mono text-sm mt-2
                                text-gray-600 dark:text-gray-300">
                                {project.description}
                            </p>

                            <div className="flex gap-4 mt-4">

                                {project.link && (
                                    <Link href={project.link} target="_blank" rel="noopener noreferrer"
                                        className="text-sm text-gradient">
                                        Live Site ↗
                                    </Link>
                                )}

                                {project.github && (
                                    <Link href={project.github} target="_blank" rel="noopener noreferrer"
                                        className="text-sm text-gradient">
                                        GitHub ↗
                                    </Link>
                                )}

                            </div>

                        </div>

                    </div>

                ))}
            </div>
        </div>
    );
}

export default ProjectGrid;