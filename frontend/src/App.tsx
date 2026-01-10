import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CreateQuiz from "./pages/CreateQuiz";
import QuizList from "./pages/QuizList";
import QuizDetail from "./pages/QuizDetail";
import styles from "./App.module.css";
import NotFound from "./pages/NotFound";

const App: React.FC = () => (
  <Router>
    <nav className={styles.nav}>
      <Link to="/create" className={styles.navLink}>
        Create Quiz
      </Link>
      <Link to="/quizzes" className={styles.navLink}>
        Quiz List
      </Link>
    </nav>

    <Routes>
      <Route path="/create" element={<CreateQuiz />} />
      <Route path="/quizzes" element={<QuizList />} />
      <Route path="/quizzes/:id" element={<QuizDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>

    <ToastContainer position="top-right" autoClose={3000} theme="colored" />
  </Router>
);

export default App;
