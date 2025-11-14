// frontend/src/pages/StudentList.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useStudents } from '../context/StudentsContext.jsx';

const StudentList = () => {
  const { students, loading, deleteStudent } = useStudents();
  const [deletingId, setDeletingId] = React.useState(null);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) {
      return;
    }

    try {
      setDeletingId(id);
      await deleteStudent(id);
    } catch (error) {
      console.error('Error deleting student:', error);
      alert('Failed to delete student: ' + error.message);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600">Loading students...</div>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          No students found
        </h2>
        <Link
          to="/students/new"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Add Your First Student
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Students</h1>
        <Link
          to="/students/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Add New Student
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {students.map((student) => (
          <div
            key={student._id}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {student.firstName} {student.lastName}
                </h3>
                <p className="text-gray-600 text-sm">{student.email}</p>
              </div>
            </div>

            <div className="mb-4">
              <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                {student.classLevel}
              </span>
            </div>

            {student.grades && student.grades.length > 0 && (
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-1">Grades:</p>
                <div className="space-y-1">
                  {student.grades.slice(0, 3).map((grade, idx) => (
                    <div key={idx} className="text-sm text-gray-600">
                      {grade.subject}: <span className="font-semibold">{grade.score}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-2 mt-4">
              <Link
                to={`/students/${student._id}`}
                className="flex-1 text-center bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md transition-colors"
              >
                View
              </Link>
              <Link
                to={`/students/${student._id}/edit`}
                className="flex-1 text-center bg-blue-200 hover:bg-blue-300 text-blue-800 px-4 py-2 rounded-md transition-colors"
              >
                Edit
              </Link>
              <button
                onClick={() => handleDelete(student._id)}
                disabled={deletingId === student._id}
                className="flex-1 bg-red-200 hover:bg-red-300 text-red-800 px-4 py-2 rounded-md transition-colors disabled:opacity-50"
              >
                {deletingId === student._id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentList;

