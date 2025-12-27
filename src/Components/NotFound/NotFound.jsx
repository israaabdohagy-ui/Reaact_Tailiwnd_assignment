import React from 'react';
import { Link } from 'react-router-dom';
import StarDivider from '../StarDivider/StarDivider';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <section className={`d-flex align-items-center justify-content-center ${styles.notFoundSection}`}>
      <div className="text-center">
        <h1 className={styles.errorCode}>404</h1>
        <h2 className="text-uppercase fw-bold mb-3 text-white" >
          Page Not Found
        </h2>
        <div className="mb-4">
          <StarDivider color="white" />
        </div>
        <p className="lead text-white mb-4">
          We couldn't find what you were looking for.
        </p>
        <Link to="/" className={`btn ${styles.btnHome}`}>
          Go Home
        </Link>
      </div>
    </section>
  );
}