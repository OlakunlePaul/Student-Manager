// frontend/src/context/StudentsContext.jsx
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { studentsAPI } from '../api/api.js';
import { io } from 'socket.io-client';

const StudentsContext = createContext();

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export const useStudents = () => {
  const context = useContext(StudentsContext);
  if (!context) {
    throw new Error('useStudents must be used within a StudentsProvider');
  }
  return context;
};

export const StudentsProvider = ({ children }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [socket, setSocket] = useState(null);

  // Initialize socket connection
  useEffect(() => {
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    // Listen for real-time updates
    newSocket.on('student:created', (student) => {
      setStudents((prev) => [student, ...prev]);
    });

    newSocket.on('student:updated', (student) => {
      setStudents((prev) =>
        prev.map((s) => (s._id === student._id ? student : s))
      );
    });

    newSocket.on('student:deleted', ({ id }) => {
      setStudents((prev) => prev.filter((s) => s._id !== id));
    });

    return () => {
      newSocket.close();
    };
  }, []);

  // Fetch all students
  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await studentsAPI.getAll();
      setStudents(response.data.data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // Create student
  const createStudent = async (studentData) => {
    try {
      setError(null);
      const response = await studentsAPI.create(studentData);
      // Socket will handle the update, but we can also update locally
      return response.data.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Update student
  const updateStudent = async (id, studentData) => {
    try {
      setError(null);
      const response = await studentsAPI.update(id, studentData);
      // Socket will handle the update
      return response.data.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Delete student
  const deleteStudent = async (id) => {
    try {
      setError(null);
      await studentsAPI.delete(id);
      // Socket will handle the update
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Get student by ID
  const getStudentById = (id) => {
    return students.find((s) => s._id === id);
  };

  const value = {
    students,
    loading,
    error,
    fetchStudents,
    createStudent,
    updateStudent,
    deleteStudent,
    getStudentById
  };

  return (
    <StudentsContext.Provider value={value}>
      {children}
    </StudentsContext.Provider>
  );
};

