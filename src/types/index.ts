import { Document, Types } from 'mongoose';

export interface IUser extends Document {
  username: string;
  email: string;
  password?: string;
  role: 'user' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

export interface IBlog extends Document {
  title: string;
  slug: string;
  content: string;
  author: Types.ObjectId | IUser;
  tags: string[];
  likes: Types.ObjectId[];
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IComment extends Document {
  content: string;
  author: Types.ObjectId | IUser;
  blog: Types.ObjectId | IBlog;
  createdAt: Date;
  updatedAt: Date;
}
