import Link from "next/link";
import connectToDatabase from "@/Lib/mongodb";
import Blog from "@/models/Blog";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { revalidatePath } from "next/cache";

async function getBlogs() {
    await connectToDatabase;
    const blogs = await Blog.find({}).sort({ createdAt: -1 });
    return blogs;
}

async function deleteBlog(formData: FormData) {
    "use server";
    const id = formData.get("id");
    if (id) {
        await connectToDatabase;
        await Blog.findByIdAndDelete(id);
        revalidatePath("/admin/blogs");
    }
}

export default async function AdminBlogs() {
    const blogs = await getBlogs();

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Manage Blogs</h1>
                <Link href="/admin/blogs/new" className="px-4 py-2 bg-primary text-white rounded-lg flex items-center gap-2 hover:bg-primary/90 transition">
                    <Plus className="size-4" /> New Blog
                </Link>
            </div>

            <div className="glass-panel rounded-xl overflow-hidden">
                <table className="w-full text-left bg-transparent">
                    <thead className="bg-white/5 text-gray-400">
                        <tr>
                            <th className="p-4 font-medium">Title</th>
                            <th className="p-4 font-medium">Status</th>
                            <th className="p-4 font-medium">Created</th>
                            <th className="p-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {blogs.map((blog: any) => (
                            <tr key={blog._id} className="hover:bg-white/5 transition">
                                <td className="p-4 font-medium text-gray-200">{blog.title}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-semibold ${blog.isPublished ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                                        {blog.isPublished ? 'Published' : 'Draft'}
                                    </span>
                                </td>
                                <td className="p-4 text-gray-400 text-sm">
                                    {new Date(blog.createdAt).toLocaleDateString()}
                                </td>
                                <td className="p-4 flex gap-2 justify-end">
                                    <Link href={`/admin/blogs/${blog._id}`} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded transition">
                                        <Edit2 className="size-4" />
                                    </Link>
                                    <form action={deleteBlog}>
                                        <input type="hidden" name="id" value={blog._id.toString()} />
                                        <button type="submit" className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded transition">
                                            <Trash2 className="size-4" />
                                        </button>
                                    </form>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {blogs.length === 0 && (
                    <div className="p-8 text-center text-gray-500">
                        No blogs found. Create one to get started.
                    </div>
                )}
            </div>
        </div>
    );
}
