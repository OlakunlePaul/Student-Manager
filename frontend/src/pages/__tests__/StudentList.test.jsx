// frontend/src/pages/__tests__/StudentList.test.jsx
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import StudentList from '../StudentList.jsx';
import { StudentsProvider } from '../../context/StudentsContext.jsx';
import { studentsAPI } from '../../api/api.js';

// Mock the API
jest.mock('../../api/api.js', () => ({
  studentsAPI: {
    getAll: jest.fn()
  }
}));

// Mock socket.io-client
jest.mock('socket.io-client', () => {
  return jest.fn(() => ({
    on: jest.fn(),
    emit: jest.fn(),
    close: jest.fn()
  }));
});

const renderWithProviders = (ui) => {
  return render(
    <BrowserRouter>
      <StudentsProvider>
        {ui}
      </StudentsProvider>
    </BrowserRouter>
  );
};

describe('StudentList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should display loading state initially', async () => {
    studentsAPI.getAll.mockImplementation(() => 
      new Promise(() => {}) // Never resolves
    );

    renderWithProviders(<StudentList />);
    
    expect(screen.getByText('Loading students...')).toBeInTheDocument();
  });

  it('should display students when loaded', async () => {
    const mockStudents = [
      {
        _id: '1',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        classLevel: 'Freshman',
        grades: []
      },
      {
        _id: '2',
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane@example.com',
        classLevel: 'Sophomore',
        grades: []
      }
    ];

    studentsAPI.getAll.mockResolvedValue({
      data: {
        data: mockStudents
      }
    });

    renderWithProviders(<StudentList />);

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    });
  });

  it('should display empty state when no students', async () => {
    studentsAPI.getAll.mockResolvedValue({
      data: {
        data: []
      }
    });

    renderWithProviders(<StudentList />);

    await waitFor(() => {
      expect(screen.getByText('No students found')).toBeInTheDocument();
    });
  });
});

