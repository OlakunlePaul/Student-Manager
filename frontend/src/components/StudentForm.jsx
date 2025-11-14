// frontend/src/components/StudentForm.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStudents } from '../context/StudentsContext.jsx';
import { studentsAPI } from '../api/api.js';

const StudentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getStudentById, createStudent, updateStudent } = useStudents();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    classLevel: 'Freshman',
    enrollmentDate: new Date().toISOString().split('T')[0],
    grades: []
  });

  const [gradeInput, setGradeInput] = useState({ subject: '', score: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);

  useEffect(() => {
    if (isEditMode) {
      const fetchStudent = async () => {
        try {
          setFetching(true);
          let student = getStudentById(id);
          
          if (!student) {
            const response = await studentsAPI.getById(id);
            student = response.data.data;
          }

          if (student) {
            setFormData({
              firstName: student.firstName || '',
              lastName: student.lastName || '',
              email: student.email || '',
              classLevel: student.classLevel || 'Freshman',
              enrollmentDate: student.enrollmentDate
                ? new Date(student.enrollmentDate).toISOString().split('T')[0]
                : new Date().toISOString().split('T')[0],
              grades: student.grades || []
            });
          }
        } catch (err) {
          console.error('Error fetching student:', err);
          alert('Failed to load student: ' + err.message);
          navigate('/');
        } finally {
          setFetching(false);
        }
      };

      fetchStudent();
    }
  }, [id, isEditMode, getStudentById, navigate]);

  const validate = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.classLevel) {
      newErrors.classLevel = 'Class level is required';
    }

    if (!formData.enrollmentDate) {
      newErrors.enrollmentDate = 'Enrollment date is required';
    }

    // Validate grades
    formData.grades.forEach((grade, idx) => {
      if (!grade.subject.trim()) {
        newErrors[`grade_${idx}_subject`] = 'Subject is required';
      }
      if (grade.score === '' || grade.score < 0 || grade.score > 100) {
        newErrors[`grade_${idx}_score`] = 'Score must be between 0 and 100';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleAddGrade = () => {
    if (!gradeInput.subject.trim() || gradeInput.score === '') {
      alert('Please fill in both subject and score');
      return;
    }

    const score = parseFloat(gradeInput.score);
    if (isNaN(score) || score < 0 || score > 100) {
      alert('Score must be a number between 0 and 100');
      return;
    }

    setFormData((prev) => ({
      ...prev,
      grades: [...prev.grades, { subject: gradeInput.subject, score }]
    }));

    setGradeInput({ subject: '', score: '' });
  };

  const handleRemoveGrade = (index) => {
    setFormData((prev) => ({
      ...prev,
      grades: prev.grades.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      setLoading(true);
      setErrors({});

      if (isEditMode) {
        await updateStudent(id, formData);
      } else {
        await createStudent(formData);
      }

      navigate('/');
    } catch (err) {
      setErrors({ submit: err.message });
      console.error('Error saving student:', err);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600">Loading student data...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          {isEditMode ? 'Edit Student' : 'Add New Student'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8">
        {errors.submit && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {errors.submit}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
              First Name *
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.firstName ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.firstName && (
              <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>
            )}
          </div>

          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
              Last Name *
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.lastName ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.lastName && (
              <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="classLevel" className="block text-sm font-medium text-gray-700 mb-2">
              Class Level *
            </label>
            <select
              id="classLevel"
              name="classLevel"
              value={formData.classLevel}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.classLevel ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="Freshman">Freshman</option>
              <option value="Sophomore">Sophomore</option>
              <option value="Junior">Junior</option>
              <option value="Senior">Senior</option>
            </select>
            {errors.classLevel && (
              <p className="mt-1 text-sm text-red-600">{errors.classLevel}</p>
            )}
          </div>
        </div>

        <div className="mb-6">
          <label htmlFor="enrollmentDate" className="block text-sm font-medium text-gray-700 mb-2">
            Enrollment Date *
          </label>
          <input
            type="date"
            id="enrollmentDate"
            name="enrollmentDate"
            value={formData.enrollmentDate}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.enrollmentDate ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.enrollmentDate && (
            <p className="mt-1 text-sm text-red-600">{errors.enrollmentDate}</p>
          )}
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Grades</h3>
          
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Subject"
              value={gradeInput.subject}
              onChange={(e) => setGradeInput({ ...gradeInput, subject: e.target.value })}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="Score (0-100)"
              min="0"
              max="100"
              value={gradeInput.score}
              onChange={(e) => setGradeInput({ ...gradeInput, score: e.target.value })}
              className="w-32 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={handleAddGrade}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
            >
              Add Grade
            </button>
          </div>

          {formData.grades.length > 0 && (
            <div className="space-y-2">
              {formData.grades.map((grade, idx) => (
                <div key={idx} className="flex items-center justify-between bg-gray-50 p-3 rounded-md">
                  <span className="text-gray-800">
                    <strong>{grade.subject}:</strong> {grade.score}%
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveGrade(idx)}
                    className="text-red-600 hover:text-red-800 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {loading ? 'Saving...' : isEditMode ? 'Update Student' : 'Create Student'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="bg-gray-300 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-400 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default StudentForm;

