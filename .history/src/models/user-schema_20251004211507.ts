import { model, Schema, Document } from 'mongoose'

export interface IUserSchema {
  email: string
}

// Interface completa incluindo campos do Mongoose
export interface IUserDocument extends IUserSchema, Document {
  createdAt: Date
  updatedAt: Date
}

const UserSchema = new Schema<IUserSchema>(
  {
    email: { type: String, required: true, unique: true },
  },
  { timestamps: true },
)

export const UserModel = model<IUserDocument>('Users', UserSchema)
