import React from 'react';

export default function StarDivider({ color = 'white' }) {
    const lineClass = color === 'dark' ? 'bg-[#2c3e50]' : 'bg-white';
    const iconClass = color === 'dark' ? 'text-[#2c3e50]' : 'text-white';

    return (
        <div className="mb-3 flex items-center justify-center">
            <div className={`h-0.75 w-20 ${lineClass}`}></div>
            <i className={`fa-solid fa-star mx-3 text-base ${iconClass}`}></i>
            <div className={`h-0.75 w-20 ${lineClass}`}></div>
        </div>
    );
}
