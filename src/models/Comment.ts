import mongoose, { Schema } from 'mongoose';
import { IComment } from '@/types';

const CommentSchema: Schema = new Schema(
    {
        content: {
            type: String,
            required: [true, 'Please provide content'],
        },
        author: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        blog: {
            type: Schema.Types.ObjectId,
            ref: 'Blog',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.models.Comment || mongoose.model<IComment>('Comment', CommentSchema);
