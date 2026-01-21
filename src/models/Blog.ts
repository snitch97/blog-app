import mongoose, { Schema } from 'mongoose';
import { IBlog } from '@/types';

const BlogSchema: Schema = new Schema(
    {
        title: {
            type: String,
            required: [true, 'Please provide a title'],
            trim: true,
        },
        slug: {
            type: String,
            required: [true, 'Please provide a slug'],
            unique: true,
            trim: true,
        },
        content: {
            type: String,
            required: [true, 'Please provide content'],
        },
        author: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        tags: {
            type: [String],
            default: [],
        },
        likes: {
            type: [{ type: Schema.Types.ObjectId, ref: 'User' }],
            default: [],
        },
        isPublished: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.models.Blog || mongoose.model<IBlog>('Blog', BlogSchema);
