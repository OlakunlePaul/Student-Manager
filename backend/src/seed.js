// backend/src/seed.js
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Student from './models/Student.js';

dotenv.config();

const seedData = [
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    classLevel: 'Freshman',
    enrollmentDate: new Date('2024-01-15'),
    grades: [
      { subject: 'Mathematics', score: 85 },
      { subject: 'English', score: 92 },
      { subject: 'Science', score: 78 }
    ]
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    classLevel: 'Sophomore',
    enrollmentDate: new Date('2023-09-01'),
    grades: [
      { subject: 'Mathematics', score: 95 },
      { subject: 'English', score: 88 },
      { subject: 'History', score: 90 }
    ]
  },
  {
    firstName: 'Michael',
    lastName: 'Johnson',
    email: 'michael.johnson@example.com',
    classLevel: 'Junior',
    enrollmentDate: new Date('2022-09-01'),
    grades: [
      { subject: 'Mathematics', score: 78 },
      { subject: 'Physics', score: 82 },
      { subject: 'Chemistry', score: 85 }
    ]
  },
  {
    firstName: 'Emily',
    lastName: 'Williams',
    email: 'emily.williams@example.com',
    classLevel: 'Senior',
    enrollmentDate: new Date('2021-09-01'),
    grades: [
      { subject: 'Mathematics', score: 98 },
      { subject: 'English', score: 95 },
      { subject: 'Biology', score: 92 }
    ]
  },
  {
    firstName: 'David',
    lastName: 'Brown',
    email: 'david.brown@example.com',
    classLevel: 'Freshman',
    enrollmentDate: new Date('2024-01-20'),
    grades: [
      { subject: 'Mathematics', score: 72 },
      { subject: 'English', score: 75 }
    ]
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing data
    await Student.deleteMany({});
    console.log('Cleared existing students');
    
    // Insert seed data
    const students = await Student.insertMany(seedData);
    console.log(`Seeded ${students.length} students`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

