import { model, Schema } from 'mongoose'
export interface IUserSchema {
  email: string
}

const UserSchema = new Schema<IUserSchema>(
  {
    email: { type: String, required: true, unique: true },
  },
  { timestamps: true },
)

export const UserModel = model<IUserSchema>('Users', UserSchema)
