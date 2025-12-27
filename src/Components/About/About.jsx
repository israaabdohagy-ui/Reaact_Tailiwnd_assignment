import React from 'react';
import StarDivider from '../StarDivider/StarDivider';

export default function About() {
    return (
        <section className={"bg-[#1abc9c] text-white"}>
            <div className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-4">
                <h2 className="mb-3 text-[2.5rem] font-bold uppercase">About Component</h2>
                    <StarDivider/>
                <div className="flex w-full flex-col px-12 md:flex-row">
                    <div className="md:w-1/2 md:pl-12">
                        <p className="text-base font-light">
                            Freelancer is a free Tailwind theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
                        </p>
                    </div>
                    <div className="mt-6 md:mt-0 md:w-1/2 md:pr-12">
                        <p className="text-base font-light">
                            Freelancer is a free Tailwind theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
