import React from 'react';
import type { FeatureDetails } from '../types';

const FeatureListSection: React.FC<{ title: string; items: string[]; icon: React.ReactNode }> = ({ title, items, icon }) => (
    <div>
        <h3 className="flex items-center text-xl font-bold mb-4 text-cyan-400">
            {icon}
            <span className="ml-2">{title}</span>
        </h3>
        {items.length > 0 ? (
            <div className="flex flex-wrap gap-2">
                {items.map((item, index) => (
                    <span key={index} className="px-3 py-1 bg-gray-700 text-cyan-300 text-sm font-medium rounded-full">
                        {item}
                    </span>
                ))}
            </div>
        ) : (
            <p className="text-gray-400 italic">No specific features listed for this category.</p>
        )}
    </div>
);


const FeatureDetailsCard: React.FC<{ data: FeatureDetails }> = ({ data }) => {
    return (
        <div className="w-full max-w-4xl mx-auto bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl shadow-2xl p-6 md:p-8 mt-8 animate-fade-in">
            <header className="text-center mb-6">
                <h2 className="text-4xl font-extrabold text-white tracking-tight">{data.year} {data.make} {data.model}</h2>
            </header>

            <p className="text-lg text-gray-300 mb-8 text-center italic">{data.summary}</p>

            <div className="space-y-8">
                <FeatureListSection 
                    title="Exterior Features" 
                    items={data.exteriorFeatures} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m-9 9h18" /></svg>}
                />
                 <FeatureListSection 
                    title="Interior Features" 
                    items={data.interiorFeatures} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>}
                />
                 <FeatureListSection 
                    title="Safety & Driver Assistance" 
                    items={data.safetyFeatures} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.417V21h18v-.583c0-3.46-2.29-6.44-5.382-7.417z" /></svg>}
                />
                 <FeatureListSection 
                    title="Infotainment & Connectivity" 
                    items={data.infotainmentFeatures} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
                />
            </div>
        </div>
    );
};

export default FeatureDetailsCard;
