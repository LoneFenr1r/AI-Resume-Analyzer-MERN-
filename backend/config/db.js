import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI

    if (!mongoURI) {
      throw new Error(
        '❌ MONGO_URI not found in .env file. Please check MongoDB Atlas setup guide.'
      )
    }

    
    await mongoose.connect(mongoURI)

    console.log('✅ MongoDB Connected Successfully')
    console.log(`📊 Database: resumeanalyzer`)
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message)
    process.exit(1)
  }
}

export default connectDB
