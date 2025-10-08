import { Model, Schema } from 'mongoose'
interface IUserSchema {
  email: string
}

const UserSchema = new Schema<IUserSchema>(
  {
    email: { type: String, required: true, unique: true },
  },
  { timestamps: true },
)

export const UserModel = Model<IUserSchema>('User', UserSchema)
