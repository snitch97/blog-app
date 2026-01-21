import { NextResponse } from "next/server";
import connectToDatabase from "@/Lib/mongodb";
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
        await connectToDatabase;

        const blog = await Blog.findById(id);
        if (!blog) {
            return NextResponse.json({ message: "Blog not found" }, { status: 404 });
        }

        const userId = session.user.id;
        const isLiked = blog.likes.includes(userId);

        if (isLiked) {
            // Unlike
            blog.likes = blog.likes.filter((like: any) => like.toString() !== userId);
        } else {
            // Like
            blog.likes.push(userId);
        }

        await blog.save();

        return NextResponse.json(
            { message: isLiked ? "Blog unliked" : "Blog liked", likes: blog.likes },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { message: "Error toggling like", error: error.message },
            { status: 500 }
        );
    }
}
