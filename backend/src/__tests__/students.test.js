// backend/src/__tests__/students.test.js
import request from 'supertest';
import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import studentsRoutes from '../routes/students.js';
import Student from '../models/Student.js';
import connectDB from '../config/db.js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.test' });

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  req.io = io;
  next();
});
app.use('/api/students', studentsRoutes);

describe('Students API', () => {
  beforeAll(async () => {
    await connectDB();
  });

  afterAll(async () => {
    await Student.deleteMany({});
    httpServer.close();
  });

  beforeEach(async () => {
    await Student.deleteMany({});
  });

  describe('GET /api/students', () => {
    it('should return empty array when no students exist', async () => {
      const res = await request(app)
        .get('/api/students')
        .expect(200);
      
      expect(res.body.success).toBe(true);
      expect(res.body.count).toBe(0);
      expect(res.body.data).toEqual([]);
    });

    it('should return all students', async () => {
      const student = await Student.create({
        firstName: 'Test',
        lastName: 'Student',
        email: 'test@example.com',
        classLevel: 'Freshman',
        enrollmentDate: new Date()
      });

      const res = await request(app)
        .get('/api/students')
        .expect(200);
      
      expect(res.body.success).toBe(true);
      expect(res.body.count).toBe(1);
      expect(res.body.data[0].firstName).toBe('Test');
    });
  });

  describe('POST /api/students', () => {
    it('should create a new student', async () => {
      const newStudent = {
        firstName: 'New',
        lastName: 'Student',
        email: 'new@example.com',
        classLevel: 'Sophomore',
        enrollmentDate: new Date()
      };

      const res = await request(app)
        .post('/api/students')
        .send(newStudent)
        .expect(201);
      
      expect(res.body.success).toBe(true);
      expect(res.body.data.firstName).toBe('New');
      expect(res.body.data.email).toBe('new@example.com');
    });

    it('should return error for invalid data', async () => {
      const invalidStudent = {
        firstName: '',
        email: 'invalid-email'
      };

      const res = await request(app)
        .post('/api/students')
        .send(invalidStudent)
        .expect(400);
      
      expect(res.body.success).toBe(false);
    });
  });
});

