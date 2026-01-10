import React from "react";
import { Formik, Form, FieldArray, Field, ErrorMessage } from "formik";
import { toast } from "react-toastify";
import QuestionBuilder from "../components/QuestionBuilder";
import type { QuizFormValues } from "../components/QuestionBuilder.types";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
import styles from "./CreateQuiz.module.css";

const CreateQuiz: React.FC = () => {
  const navigate = useNavigate();
  const initialValues: QuizFormValues = { title: "", questions: [] };

  const validate = (values: QuizFormValues) => {
    const errors: any = {};
    if (!values.title.trim()) errors.title = "Quiz title is required";
    if (values.questions.length === 0)
      errors.questions = "Add at least one question";
    return errors;
  };

  return (
    <div className={styles.container}>
      <h2>Create New Quiz</h2>
      <Formik
        initialValues={initialValues}
        validate={validate}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            await api.post("/quizzes", values);
            toast.success("Quiz created successfully!");
            setTimeout(() => navigate("/quizzes"), 1000);
          } catch (err) {
            toast.error("Failed to create quiz. Check your connection.");
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ values, errors, isSubmitting }) => (
          <Form>
            <div className={styles.fieldGroup}>
              <label className={styles.label}>Quiz Title:</label>
              <Field
                name="title"
                placeholder="Enter quiz title"
                className={styles.input}
              />
              <ErrorMessage
                name="title"
                component="div"
                className={styles.error}
              />
            </div>
            <FieldArray name="questions">
              {(arrayHelpers) => (
                <div>
                  <h3>Questions</h3>
                  {typeof errors.questions === "string" && (
                    <div className={styles.error}>{errors.questions}</div>
                  )}
                  {values.questions.map((_, index) => (
                    <QuestionBuilder
                      key={index}
                      index={index}
                      values={values}
                      remove={arrayHelpers.remove}
                    />
                  ))}
                  <button
                    type="button"
                    className={styles.button}
                    onClick={() =>
                      arrayHelpers.push({
                        type: "INPUT",
                        text: "",
                        options: [],
                      })
                    }
                  >
                    + Add Question
                  </button>
                </div>
              )}
            </FieldArray>
            <button
              type="submit"
              disabled={isSubmitting}
              className={styles.submitButton}
            >
              {isSubmitting ? "Creating..." : "Create Quiz"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CreateQuiz;
