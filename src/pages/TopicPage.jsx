import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { curriculum } from '../data/curriculum';
import CodeEditor from '../components/CodeEditor';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/atom-one-dark.css';
import Breadcrumb from '../components/Breadcrumb';
import ReadingTime from '../components/ReadingTime';
import TableOfContents from '../components/TableOfContents';
import ShareButtons from '../components/ShareButtons';
import SkeletonLoader from '../components/SkeletonLoader';

const TopicPage = () => {
    const { topicId } = useParams();
    const [topic, setTopic] = useState(null);
    const [category, setCategory] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        // Find the topic and its parent category
        let foundTopic = null;
        let foundCategory = null;

        for (const cat of curriculum) {
            const t = cat.topics.find(t => t.id === topicId);
            if (t) {
                foundTopic = t;
                foundCategory = cat;
                break;
            }
        }

        setTopic(foundTopic);
        setCategory(foundCategory);
        
        // Simulate loading for better UX
        setTimeout(() => setIsLoading(false), 300);
    }, [topicId]);

    if (isLoading) {
        return <SkeletonLoader />;
    }

    if (!topic) {
        return (
            <div className="min-h-screen pt-20 flex items-center justify-center">
                 <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Topic Not Found</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">The topic "{topicId}" does not exist.</p>
                    <Link to="/" className="text-blue-600 hover:underline">Return Home</Link>
                 </div>
            </div>
        );
    }

    const breadcrumbItems = [
        { label: 'Home', href: '/' },
        { label: category?.title || 'Topics', href: '/' },
        { label: topic.title }
    ];

    return (
        <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <div className="max-w-7xl mx-auto pb-12">
                <div className="lg:grid lg:grid-cols-4 lg:gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        {/* Breadcrumb */}
                        <Breadcrumb items={breadcrumbItems} />
                        
                        <div className="mb-8">
                             <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 mb-4">
                                {category?.title}
                             </span>
                            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
                                {topic.title}
                            </h1>
                            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                                {topic.description}
                            </p>
                            
                            {/* Reading Time and Share */}
                            <div className="flex flex-wrap items-center gap-6 mt-4">
                                <ReadingTime content={topic.content} />
                                <ShareButtons title={`${topic.title} - MasterJs`} />
                            </div>
                        </div>

                        {/* Content Section - Simplified Markdown Rendering */}
                        {topic.content && (
                            <div className="prose dark:prose-invert max-w-none bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 mb-8">
                               <ReactMarkdown rehypePlugins={[rehypeHighlight]}>{topic.content}</ReactMarkdown>
                            </div>
                        )}

                        {/* Challenges Section */}
                        {topic.challenges && topic.challenges.length > 0 ? (
                             <div className="space-y-8">
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white border-b pb-2 border-gray-200 dark:border-gray-700">
                                    Coding Challenges
                                </h2>
                                {topic.challenges.map(challenge => (
                                    <div key={challenge.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
                                        <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                                            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center">
                                                <svg className="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                                                {challenge.title}
                                            </h3>
                                            <p className="mt-2 text-gray-600 dark:text-gray-400">
                                                {challenge.description}
                                            </p>
                                        </div>
                                        <div className="h-96">
                                             <CodeEditor 
                                                initialCode={challenge.initialCode} 
                                                expectedOutput={challenge.expectedOutput}
                                                hint={challenge.hint}
                                             />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-8">
                                 <h2 className="text-2xl font-bold text-gray-900 dark:text-white border-b pb-2 border-gray-200 dark:border-gray-700">
                                    Interactive Playground
                                 </h2>
                                 <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden p-6">
                                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                                        Use this editor to experiment with the concepts you just learned!
                                    </p>
                                     <div className="h-96">
                                         <CodeEditor 
                                            initialCode={`// Try the code examples here!\n\nconsole.log("Hello, World!");`} 
                                         />
                                    </div>
                                 </div>
                            </div>
                        )}
                    </div>
                    
                    {/* Table of Contents Sidebar */}
                    <div className="lg:col-span-1">
                        <TableOfContents content={topic.content} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopicPage;
