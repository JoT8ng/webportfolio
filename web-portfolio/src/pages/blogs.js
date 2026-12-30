import Layout from '../components/layout'
import Link from 'next/link';
import Blogdata from '../data/blogs'


const Blogs = () => {

    return (
        <Layout>
            <div>
                <div className='flex flex-col bg-gray-light dark:bg-gray-dark gap-2 px-20 pt-10 pb-10'>
                    <p className='font-mono text-sm sm:text-xs text-black dark:text-white'>PORTFOLIO / BLOG INDEX</p>
                    <h1 className='font-sans font-bold text-black dark:text-white text-3xl'>Blogs</h1>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 px-20 pb-20 bg-gray-light dark:bg-gray-dark">
                    {Blogdata.Blogs.map(blog => (
                        <Link
                            key={blog.id}
                            href={blog.link}
                            className="group border-t border-gray-300 dark:border-gray-600 pt-5 pb-4"
                        >
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-xs font-mono text-gray-500">
                                    {blog.date}
                                </span>

                                <span className="text-xs text-gradient">
                                    {blog.category}
                                </span>
                            </div>

                            <h2 className="text-lg font-bold text-black dark:text-white
                                group-hover:text-gradient transition-colors">
                                {blog.title}
                            </h2>

                            <p className="font-mono text-sm text-gray-600 dark:text-gray-300 mt-3">
                                {blog.description}
                            </p>

                            <div className="mt-5 text-sm text-gradient">
                                Read article ↗
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </Layout>
    )
}

export default Blogs;
