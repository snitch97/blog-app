import { NextResponse } from "next/server";
import connectToDatabase from "@/Lib/mongodb";
import Blog from "@/models/Blog";
import { auth } from "@/auth";

export async function GET(req: Request) {
    try {
        await connectToDatabase;
        // Fetch published blogs, sorted by newest first
        const blogs = await Blog.find({ isPublished: true })
            .populate("author", "username email")
            .sort({ createdAt: -1 });

        return NextResponse.json({ blogs }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json(
            { message: "Error fetching blogs", error: error.message },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const session = await auth();

        if (!session || !session.user) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const { title, slug, content, tags, isPublished } = await req.json();

        if (!title || !slug || !content) {
            return NextResponse.json(
                { message: "Title, slug, and content are required" },
                { status: 400 }
            );
        }

        await connectToDatabase;

        const newBlog = await Blog.create({
            title,
            slug,
            content,
            tags,
            isPublished,
            author: session.user.id,
        });

        return NextResponse.json(
            { message: "Blog created successfully", blog: newBlog },
            { status: 201 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { message: "Error creating blog", error: error.message },
            { status: 500 }
        );
    }
}
