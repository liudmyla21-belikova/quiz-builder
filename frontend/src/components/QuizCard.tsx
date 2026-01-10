import React from "react";
import { Link } from "react-router-dom";
import styles from "./QuizCard.module.css";

interface QuizCardProps {
  id: string;
  title: string;
  questionsCount: number;
  onDelete: (id: string) => void;
}

const QuizCard: React.FC<QuizCardProps> = ({
  id,
  title,
  questionsCount,
  onDelete,
}) => {
  return (
    <div className={styles.card}>
      <div>
        <Link to={`/quizzes/${id}`} className={styles.title}>
          {title}
        </Link>
        <span className={styles.info}>({questionsCount} questions)</span>
      </div>
      <div className={styles.actions}>
        <button className={styles.deleteButton} onClick={() => onDelete(id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default QuizCard;
