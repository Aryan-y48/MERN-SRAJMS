import React from "react";
import Login from "./Screens/Login";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import mystore from "./redux/store";
import FunctionalHome from "./Screens/Student/FunctionalHome";
import NewFacultyHome from "./Screens/Faculty/NewHome";
import NewAdminHome from "./Screens/Admin/NewHome";
import ForgetPassword from "./Screens/ForgetPassword";
import UpdatePassword from "./Screens/UpdatePassword";
import { ThemeProvider } from "./contexts/ThemeContext";
import Attendance from "./Screens/Student/Attendance";
import Assignments from "./Screens/Student/Assignments";
import Grades from "./Screens/Student/Grades";
import Library from "./Screens/Student/Library";
import Performance from "./Screens/Student/Performance";
import Exams from "./Screens/Student/Exams";
import StudentProfile from "./Screens/Student/StudentProfile";
import Journal from "./Screens/Journal";

const App = () => {
  return (
    <>
      <Provider store={mystore}>
        <ThemeProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/forget-password" element={<ForgetPassword />} />
              <Route
                path="/:type/update-password/:resetId"
                element={<UpdatePassword />}
              />
              <Route path="student" element={<FunctionalHome />} />
              <Route path="student/attendance" element={<Attendance />} />
              <Route path="student/assignments" element={<Assignments />} />
              <Route path="student/grades" element={<Grades />} />
              <Route path="student/library" element={<Library />} />
              <Route path="student/performance" element={<Performance />} />
              <Route path="student/exams" element={<Exams />} />
              <Route path="student/profile" element={<StudentProfile />} />
              <Route path="faculty" element={<NewFacultyHome />} />
              <Route path="admin" element={<NewAdminHome />} />
              <Route path="/journal" element={<Journal />} />
            </Routes>
          </Router>
        </ThemeProvider>
      </Provider>
    </>
  );
};

export default App;
