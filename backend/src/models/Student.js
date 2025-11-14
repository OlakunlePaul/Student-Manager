// backend/src/models/Student.js
import mongoose from 'mongoose';

const gradeSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: true,
    trim: true
  },
  score: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  }
}, { _id: false });

const studentSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
  },
  classLevel: {
    type: String,
    required: [true, 'Class level is required'],
    enum: ['Freshman', 'Sophomore', 'Junior', 'Senior'],
    trim: true
  },
  enrollmentDate: {
    type: Date,
    required: [true, 'Enrollment date is required'],
    default: Date.now
  },
  grades: {
    type: [gradeSchema],
    default: []
  }
}, {
  timestamps: true
});

// Index for faster email lookups
studentSchema.index({ email: 1 });

const Student = mongoose.model('Student', studentSchema);

export default Student;

