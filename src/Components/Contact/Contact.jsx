import React from 'react';
import styles from './Contact.module.css';
import StarDivider from "../StarDivider/StarDivider"; 

export default function Contact() {

    const handleSubmit = (e) => e.preventDefault();

    return (
        <section className="py-12 mb-12 min-h-[65vh]">
            <div className="mx-auto max-w-6xl px-4">
                <div className="mb-12 text-center">
                    <h2 className="text-[2.5rem] font-bold uppercase text-[#2c3e50]">Contact Section</h2>
                    <StarDivider color="dark" />
                </div>
                <div className="flex justify-center">
                    <div className="w-full lg:w-2/3">
                        <form onSubmit={handleSubmit}>
                            <div className={styles.field}>
                                <input
                                    type="text"
                                    placeholder=" "
                                    className={styles.inputField}
                                    id="userName"
                                />
                                <label htmlFor="userName" className={styles.label}>
                                    userName :
                                </label>
                            </div>
                            <div className={styles.field}>
                                <input
                                    type="number"
                                    placeholder=" "
                                    className={styles.inputField}
                                    id="userAge"
                                />
                                <label htmlFor="userAge" className={styles.label}>
                                    userAge :
                                </label>
                            </div>
                            <div className={styles.field}>
                                <input
                                    type="email"
                                    placeholder=" "
                                    className={styles.inputField}
                                    id="userEmail"
                                />
                                <label htmlFor="userEmail" className={styles.label}>
                                    userEmail :
                                </label>
                            </div>
                            <div className={styles.field}>
                                <input
                                    type="password"
                                    placeholder=" "
                                    className={styles.inputField}
                                    id="userPassword"
                                />
                                <label htmlFor="userPassword" className={styles.label}>
                                    userPassword :
                                </label>
                            </div>
                            <button type="submit" className={styles.btnSend}>
                                send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
