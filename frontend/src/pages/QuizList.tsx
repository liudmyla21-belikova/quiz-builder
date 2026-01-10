import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import styles from "./QuizList.module.css";

interface QuizListItem {
  id: number;
  title: string;
  questionCount: number;
}

const QuizList: React.FC = () => {
  const [quizzes, setQuizzes] = useState<QuizListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api
      .get("/quizzes")
      .then((res) => {
        setQuizzes(res.data);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to load quizzes. Please try again later.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this quiz?")) return;

    try {
      await api.delete(`/quizzes/${id}`);
      setQuizzes(quizzes.filter((q) => q.id !== id));
      toast.info("Quiz deleted successfully.");
    } catch (err) {
      console.error(err);
      toast.error("Error deleting quiz. Please try again.");
    }
  };

  if (isLoading) {
    return <div className={styles.container}>Loading quizzes...</div>;
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Quiz Dashboard</h2>

      {quizzes.length === 0 ? (
        <div className={styles.noData}>
          <p>No quizzes found. Create one to get started!</p>
          <Link to="/create" className={styles.createLink}>
            Create Quiz
          </Link>
        </div>
      ) : (
        quizzes.map((q) => (
          <div key={q.id} className={styles.card}>
            <div className={styles.cardLeft}>
              <Link to={`/quizzes/${q.id}`} className={styles.link}>
                {q.title}
              </Link>
              <div className={styles.questionCounts}>
                {q.questionCount} questions
              </div>
            </div>
            <button
              onClick={() => handleDelete(q.id)}
              className={styles.deleteButton}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default QuizList;
