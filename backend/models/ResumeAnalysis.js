import mongoose from 'mongoose'

const resumeAnalysisSchema = new mongoose.Schema(
  {
    
    resumeName: {
      type: String,
      required: true,
      trim: true,
    },

    score: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },

  
    strengths: {
      type: [String],
      default: [],
    },

    weaknesses: {
      type: [String],
      default: [],
    },

    
    missingSkills: {
      type: [String],
      default: [],
    },

   
    suggestions: {
      type: [String],
      default: [],
    },

    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
 
    timestamps: true,
  }
)


resumeAnalysisSchema.index({ createdAt: -1 })

const ResumeAnalysis = mongoose.model(
  'ResumeAnalysis',
  resumeAnalysisSchema
)

export default ResumeAnalysis
