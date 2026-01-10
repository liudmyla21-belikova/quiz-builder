import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../services/api";
import styles from "./QuizDetail.module.css";

const QuizDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [quiz, setQuiz] = useState<any>(null);

  useEffect(() => {
    api.get(`/quizzes/${id}`).then((res) => setQuiz(res.data));
  }, [id]);

  if (!quiz) return <div>Loading...</div>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{quiz.title} (Preview Mode)</h2>
      {quiz.questions.map((q: any, idx: number) => (
        <div key={idx} className={styles.questionCard}>
          <p className={styles.questionText}>
            <strong>
              {idx + 1}. {q.text}
            </strong>
          </p>
          <span className={styles.questionType}>{q.type}</span>

          {q.type === "INPUT" && (
            <input
              type="text"
              disabled
              placeholder="Short answer text"
              className={styles.input}
            />
          )}

          {q.type === "BOOLEAN" && (
            <div className={styles.boolean}>
              <label>
                <input type="radio" disabled /> True
              </label>
              <label>
                <input type="radio" disabled /> False
              </label>
            </div>
          )}

          {q.type === "CHECKBOX" && (
            <div className={styles.checkbox}>
              {q.options?.map((opt: string, i: number) => (
                <label key={i} style={{ display: "block" }}>
                  <input type="checkbox" disabled /> {opt}
                </label>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default QuizDetail;
