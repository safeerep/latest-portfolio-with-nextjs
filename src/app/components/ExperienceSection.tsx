import React from "react";
import { EXPERIENCE } from "../constants";

const ExperienceSection: React.FC = () => {
    return (
        <section className="px-10 lg:px-32 py-16" id="experience">
            <div className="text-center">
                <h3 className="text-2xl font-semibold py-1">
                    PROFESSIONAL EXPERIENCE
                </h3>
                <p className="text-md leading-8 text-gray-600 max-w-4xl mx-auto">
                    My professional journey as a software engineer building scalable
                    backend systems and modern web applications.
                </p>
            </div>
            <div className="mt-12 relative border-l-2 border-gray-300 dark:border-gray-700">
                {EXPERIENCE.map((exp, index) => (
                    <div key={index} className="mb-12 ml-6">
                        <span className="absolute flex items-center justify-center w-4 h-4 bg-teal-500 rounded-full -left-2 ring-8 ring-white dark:ring-gray-900"></span>
                        
                        {/* Duration */}
                        <time className="mb-1 text-sm font-normal leading-none text-gray-400">
                            {exp?.duration}
                        </time>

                        {/* Role */}
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {exp?.role}
                        </h4>

                        {/* Company */}
                        <a href={exp.companyUrl} target="_blank" className="text-teal-500 font-semibold hover:underline">
                            {exp.company}
                        </a>

                        {/* Description */}
                        <ul className="mt-3 list-disc ml-5 text-gray-600 dark:text-gray-400">
                            {exp?.description.map((point, i) => (
                                <li key={i} className="py-1">
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ExperienceSection;