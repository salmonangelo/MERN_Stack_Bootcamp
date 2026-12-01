import mongoose from 'mongoose'

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    course: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    year: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20,
    },
    profile_image: {
      type: String,
      default: '',
    },
    image_public_id: {
      type: String,
      default: '',
    },
  },
  { timestamps: true },
)

export default mongoose.model('Student', studentSchema)
