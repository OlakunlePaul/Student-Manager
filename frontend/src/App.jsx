// frontend/src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import StudentList from './pages/StudentList.jsx';
import StudentView from './pages/StudentView.jsx';
import StudentForm from './components/StudentForm.jsx';
import { useStudents } from './context/StudentsContext.jsx';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-blue-600 text-white shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link to="/" className="text-2xl font-bold">
                Student Dashboard
              </Link>
              <Link
                to="/students/new"
                className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-md transition-colors"
              >
                Add New Student
              </Link>
            </div>
          </div>
        </nav>

        <main className="container mx-auto px-4 py-8">
          <ErrorDisplay />
          <Routes>
            <Route path="/" element={<StudentList />} />
            <Route path="/students/new" element={<StudentForm />} />
            <Route path="/students/:id" element={<StudentView />} />
            <Route path="/students/:id/edit" element={<StudentForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

const ErrorDisplay = () => {
  const { error } = useStudents();
  
  if (!error) return null;

  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
      <strong>Error: </strong>{error}
    </div>
  );
};

export default App;

