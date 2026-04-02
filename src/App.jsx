import React from 'react';
import { BrowserRouter as Router, Routes, Route , Navigate} from 'react-router-dom';

import Home from './Components/Home/Home';
import Questions from './Components/Questions/HomeQ/HomeQ.jsx';
import AddQuestion from './Components/Questions/AddQ/AddQ.jsx';
import AdminLogin from './Components/Login/AdminLogin/AdminLogin.jsx';
import AdminRoute from './Routes/AdminRoute.jsx';
import StudentLogin from './Components/Login/StudentLogin/StudentLogin.jsx';
import QuestionA from './Components/Question/HomeQu.jsx';
import SolvePage from './Components/SolvePage/SolvePage.jsx';
import AdminPortal from './Components/Admin/AdminPortal.jsx';
import Students from './Components/Admin/Students/Students.jsx';
import AddStudent from './Components/Admin/Students/AddStudent/AddStudent.jsx';

function App() {



    return (
        <>
            <Router>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/admin" element={<AdminRoute><AdminPortal/></AdminRoute>}/>
                    <Route path="/admin/students" element={<AdminRoute><Students/></AdminRoute>}/>
                    <Route path="/admin/students/add" element={<AdminRoute><AddStudent/></AdminRoute>}/>
                    <Route path="/admin/questions" element={<AdminRoute> <Questions /> </AdminRoute>} />
                    <Route path="/questions/add" element={<AdminRoute><AddQuestion/></AdminRoute>} />
                    <Route path="/auth/AdminLogin" element={<AdminLogin/>} />
                    <Route path="/auth/StudentLogin" element={<StudentLogin/>} />
                    <Route path="/solve/all" element={<QuestionA/>} />
                    <Route path="/solve/q/:id" element={<SolvePage/>} />
                </Routes>
            </Router>
        </>
    );
}

export default App;



