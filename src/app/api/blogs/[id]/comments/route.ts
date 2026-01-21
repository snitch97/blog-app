import { NextResponse } from "next/server";
import connectToDatabase from "@/Lib/mongodb";
import Comment from "@/models/Comment";
import Blog from "@/models/Blog";
import { auth } from "@/auth";

export async function POST(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await auth();
        if (!session || !session.user) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const { content } = await req.json();

        if (!content) {
            return NextResponse.json(
                { message: "Content is required" },
                { status: 400 }
            );
        }

        await connectToDatabase;

        const blog = await Blog.findById(id);
        if (!blog) {
            return NextResponse.json({ message: "Blog not found" }, { status: 404 });
        }

        const newComment = await Comment.create({
            content,
            author: session.user.id,
            blog: id,
        });

        return NextResponse.json(
            { message: "Comment added successfully", comment: newComment },
            { status: 201 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { message: "Error adding comment", error: error.message },
            { status: 500 }
        );
    }
}
