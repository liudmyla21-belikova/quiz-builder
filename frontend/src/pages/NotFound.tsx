import React from "react";
import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

const NotFound: React.FC = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>404</h1>
      <p className={styles.message}>
        Oops! The page you are looking for was not found.
      </p>
      <p className={styles.subMessage}>
        It looks like you followed a broken link or entered a wrong URL.
      </p>
      <Link to="/quizzes" className={styles.link}>
        Back to Quiz List
      </Link>
    </div>
  );
};

export default NotFound;
