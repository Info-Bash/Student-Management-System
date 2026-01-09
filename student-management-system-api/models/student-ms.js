
import mongoose from 'mongoose';

const courseResultSchema = new mongoose.Schema({
  courseCode: {
    type: String,
    required: true,
    uppercase: true
  },
  score: {
    type: Number,
    min: 0,
    max: 100,
    required: true
  },
  grade: {
    type: String,
    uppercase: true
  }
});

const levelResultSchema = new mongoose.Schema({
  level: {
    type: String,
    required: true,
    trim:true
  },

  semester:{
    type:String,
    required: true,
    trim: true
  },

  courses: [courseResultSchema]
});

const StudentMsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },

  age: {
    type: Number,
    min: [16, 'Student connot be below 16 Years'],
    max: [80, 'Student Age connot be above 80'],
    required: [true, 'Age is required']
  },

  dob: {
    type: Date,
    required: [true, 'Date of Birth is required'],
    trim: true
  },

  gender: {
    type: String,
    required: [true, 'Student Gender is required'],
    trim: true
  },

  phoneNumber: {
    type: String,
    match: [/^\d{11}$/, 'Phone number must be 11 digits'],
    require: [true, 'Student phone number is required'],
    trim: true
  },

  email: {
    type: String,
    required: [true, 'Email Address is required'],
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please use a valid email'],
    unique: true
  },

  studentId: {
    type: String,
    uppercase: true,
    match: [/^U\/\d{2}\/[A-Z]+\/\d+$/, 'Invalid student ID format']
  },

  nationalId: {
    type: String,
    match: [/^\d{11}$/, 'National ID must be 11 digits'],
    uppercase: true,
    trim: true
  },

  results: {
    type: [levelResultSchema],
    default: []
  },

},
  { timestamps: true }
);

StudentMsSchema.index(
  { phoneNumber: 1 },
  {
    unique: true,
    partialFilterExpression: {
      phoneNumber: { $exists: true, $ne: null }
    }
  }
);

StudentMsSchema.index(
  { nationalId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      nationalId: { $exists: true, $ne: null }
    }
  }
);

StudentMsSchema.index(
  { studentId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      studentId: { $exists: true, $ne: null }
    }
  }
);


export default mongoose.model('StudentMS', StudentMsSchema);