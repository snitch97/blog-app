import { NextResponse } from "next/server";
import connectToDatabase from "@/Lib/mongodb";
import Blog from "@/models/Blog";
import { auth } from "@/auth";

export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await connectToDatabase;

        // Try finding by ID first, then by slug if ID allows or logic permits.
        // Assuming ID for now since filename is [id]. To support slugs, we'd need meaningful checks.
        // Let's assume the client passes an ID.
        const blog = await Blog.findById(id).populate("author", "username email");

        if (!blog) {
            return NextResponse.json(
                { message: "Blog not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({ blog }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json(
            { message: "Error fetching blog", error: error.message },
            { status: 500 }
        );
    }
}

export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await auth();
        if (!session || !session.user) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const updates = await req.json();

        await connectToDatabase;

        const blog = await Blog.findById(id);

        if (!blog) {
            return NextResponse.json({ message: "Blog not found" }, { status: 404 });
        }

        // specific authorization: only author or admin can update
        if (blog.author.toString() !== session.user.id && session.user.role !== 'admin') {
            return NextResponse.json({ message: "Forbidden" }, { status: 403 });
        }

        const updatedBlog = await Blog.findByIdAndUpdate(id, updates, {
            new: true,
            runValidators: true,
        });

        return NextResponse.json(
            { message: "Blog updated successfully", blog: updatedBlog },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { message: "Error updating blog", error: error.message },
            { status: 500 }
        );
    }
}

export async function DELETE(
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

        // specific authorization: only author or admin can delete
        if (blog.author.toString() !== session.user.id && session.user.role !== 'admin') {
            return NextResponse.json({ message: "Forbidden" }, { status: 403 });
        }

        await Blog.findByIdAndDelete(id);

        return NextResponse.json(
            { message: "Blog deleted successfully" },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { message: "Error deleting blog", error: error.message },
            { status: 500 }
        );
    }
}
