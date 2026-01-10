import React from "react";
import { FieldArray, Field, ErrorMessage } from "formik";
import type { QuizFormValues } from "./QuestionBuilder.types";
import styles from "./QuestionBuilder.module.css";

interface Props {
  index: number;
  values: QuizFormValues;
  remove: (index: number) => void;
}

const QuestionBuilder: React.FC<Props> = ({ index, values, remove }) => {
  const question = values.questions[index];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h4>Question #{index + 1}</h4>
        <button
          type="button"
          onClick={() => remove(index)}
          className={styles.removeButton}
        >
          Remove
        </button>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Question Text:</label>
        <Field
          name={`questions.${index}.text`}
          placeholder="What is your question?"
          className={styles.input}
          validate={(value: string) =>
            !value ? "Question text is required" : undefined
          }
        />
        <ErrorMessage
          name={`questions.${index}.text`}
          component="div"
          className={styles.error}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Type:</label>
        <Field
          as="select"
          name={`questions.${index}.type`}
          className={styles.input}
        >
          <option value="INPUT">Short Answer (Input)</option>
          <option value="BOOLEAN">True / False (Boolean)</option>
          <option value="CHECKBOX">Multiple Choice (Checkbox)</option>
        </Field>
      </div>

      {question.type === "CHECKBOX" && (
        <div className={styles.options}>
          <label className={styles.label}>Options:</label>
          <FieldArray name={`questions.${index}.options`}>
            {(arrayHelpers) => (
              <div>
                {question.options?.map((_, i) => (
                  <div key={i} className={styles.optionRow}>
                    <Field
                      name={`questions.${index}.options.${i}`}
                      placeholder={`Option ${i + 1}`}
                      className={styles.input}
                    />
                    <button
                      type="button"
                      className={styles.removeOptionBtn}
                      onClick={() => arrayHelpers.remove(i)}
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => arrayHelpers.push("")}
                  className={styles.addOption}
                >
                  + Add Option
                </button>
              </div>
            )}
          </FieldArray>
        </div>
      )}
    </div>
  );
};

export default QuestionBuilder;
