import React, { useState } from 'react';
import StarDivider from "../StarDivider/StarDivider";
import pic1 from '../../assets/poert1.png';
import pic2 from '../../assets/port2.png';
import pic3 from '../../assets/port3.png';

export default function Portfolio() {

    const [selectedImg, setSelectedImg] = useState(null);
    const portfolioImages = [pic1, pic2, pic3, pic1, pic2, pic3];

    const closeModel = (e) => {
        setSelectedImg(null);
    };
    const handleImageClick = (e) => {
        e.stopPropagation();
    }

    return (
        <>
            <section className="py-20 mb-20">
                <div className="mx-auto max-w-6xl px-4">
                    <div className="mb-12 text-center">
                        <h2 className="text-[#2c3e50] font-bold uppercase">Portfolio Component</h2>
                        <StarDivider color="dark" />
                    </div>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {portfolioImages.map((imgSrc, index) => (
                            <div key={index}>
                                <div
                                    className="group relative cursor-pointer overflow-hidden rounded-2xl"
                                    onClick={() => setSelectedImg(imgSrc)}
                                >
                                    <img src={imgSrc} alt={`Portfolio item ${index + 1}`} className="block w-full transition-all duration-500" />
                                    <div className="absolute inset-0 flex items-center justify-center bg-[rgba(26,188,156,0.8)] opacity-0 transition-all duration-500 group-hover:opacity-100">
                                        <i className="fa-solid fa-plus text-[5rem] text-white"></i>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {selectedImg && (
                <div className="fixed inset-0 z-40 flex items-center justify-center bg-[rgba(13,110,253,0.25)]" onClick={closeModel}>
                    <img
                        src={selectedImg}
                        alt="Selected Portfolio"
                        className="w-[600px] max-w-[90%]"
                        onClick={handleImageClick} 
                    />
                </div>
            )}
        </>
    );
}
