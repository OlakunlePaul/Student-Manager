// frontend/src/pages/StudentView.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStudents } from '../context/StudentsContext.jsx';
import { studentsAPI } from '../api/api.js';

const StudentView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getStudentById } = useStudents();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        setLoading(true);
        // Try to get from context first
        let studentData = getStudentById(id);
        
        // If not in context, fetch from API
        if (!studentData) {
          const response = await studentsAPI.getById(id);
          studentData = response.data.data;
        }
        
        setStudent(studentData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id, getStudentById]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this student?')) {
      return;
    }

    try {
      await studentsAPI.delete(id);
      navigate('/');
    } catch (err) {
      alert('Failed to delete student: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600">Loading student details...</div>
      </div>
    );
  }

  if (error || !student) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold text-red-600 mb-4">
          {error || 'Student not found'}
        </h2>
        <Link
          to="/"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Back to Students
        </Link>
      </div>
    );
  }

  const enrollmentDate = new Date(student.enrollmentDate).toLocaleDateString();
  const averageGrade = student.grades && student.grades.length > 0
    ? (student.grades.reduce((sum, g) => sum + g.score, 0) / student.grades.length).toFixed(1)
    : 'N/A';

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <Link
          to="/"
          className="text-blue-600 hover:text-blue-800 transition-colors"
        >
          ← Back to Students
        </Link>
        <div className="flex gap-2">
          <Link
            to={`/students/${id}/edit`}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Edit
          </Link>
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          {student.firstName} {student.lastName}
        </h1>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div>
            <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">
              Contact Information
            </h3>
            <p className="text-gray-800 mb-1">
              <span className="font-medium">Email:</span> {student.email}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">
              Academic Information
            </h3>
            <p className="text-gray-800 mb-1">
              <span className="font-medium">Class Level:</span>{' '}
              <span className="inline-block bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded">
                {student.classLevel}
              </span>
            </p>
            <p className="text-gray-800 mb-1">
              <span className="font-medium">Enrollment Date:</span> {enrollmentDate}
            </p>
            <p className="text-gray-800">
              <span className="font-medium">Average Grade:</span> {averageGrade}%
            </p>
          </div>
        </div>

        {student.grades && student.grades.length > 0 ? (
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Grades</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Subject
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Score
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {student.grades.map((grade, idx) => (
                    <tr key={idx}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                        {grade.subject}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-800">
                        {grade.score}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No grades recorded for this student.
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentView;

