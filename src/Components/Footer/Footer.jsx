import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className="bg-[#2c3e50] py-4 text-center text-white">
            <div className="mx-auto max-w-6xl px-4 py-4">
                <div className="grid gap-10 py-5 lg:grid-cols-3">
                    <div className="mb-8 lg:mb-0">
                        <h4 className="mb-4 uppercase">Location</h4>
                        <p className="text-lg font-light">
                            2215 John Daniel Drive
                            <br />
                            Clark, MO 65243
                        </p>
                    </div>
                    <div className="mb-8 lg:mb-0">
                        <h4 className="mb-4 uppercase">Around the Web</h4>
                        <div className="flex justify-center">
                            <a className={styles.socialIcon} href="#!"><i className="fab fa-facebook-f"></i></a>
                            <a className={styles.socialIcon} href="#!"><i className="fab fa-twitter"></i></a>
                            <a className={styles.socialIcon} href="#!"><i className="fab fa-linkedin-in"></i></a>
                            <a className={styles.socialIcon} href="#!"><i className="fas fa-globe"></i></a>
                        </div>
                    </div>
                    <div>
                        <h4 className="mb-4 uppercase">About Freelancer</h4>
                        <p className="text-lg font-light">
                            Freelance is a free to use, licensed Tailwind theme created by Route
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
