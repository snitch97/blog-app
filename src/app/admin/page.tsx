import connectToDatabase from "@/Lib/mongodb";
import Blog from "@/models/Blog";
import User from "@/models/User";
import { FileText, Users, Eye } from "lucide-react";

async function getStats() {
    await connectToDatabase;
    const totalBlogs = await Blog.countDocuments();
    const totalUsers = await User.countDocuments();
    return { totalBlogs, totalUsers };
}

export default async function AdminDashboard() {
    const { totalBlogs, totalUsers } = await getStats();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
                <p className="text-gray-400">Here's what's happening today.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="glass-panel p-6 rounded-xl relative overflow-hidden">
                    <div className="absolute top-4 right-4 p-3 bg-primary/10 rounded-lg text-primary">
                        <FileText className="size-6" />
                    </div>
                    <h3 className="text-gray-400 font-medium mb-1">Total Blogs</h3>
                    <p className="text-4xl font-bold">{totalBlogs}</p>
                </div>

                <div className="glass-panel p-6 rounded-xl relative overflow-hidden">
                    <div className="absolute top-4 right-4 p-3 bg-blue-500/10 rounded-lg text-blue-500">
                        <Users className="size-6" />
                    </div>
                    <h3 className="text-gray-400 font-medium mb-1">Total Users</h3>
                    <p className="text-4xl font-bold">{totalUsers}</p>
                </div>

                <div className="glass-panel p-6 rounded-xl relative overflow-hidden">
                    <div className="absolute top-4 right-4 p-3 bg-green-500/10 rounded-lg text-green-500">
                        <Eye className="size-6" />
                    </div>
                    <h3 className="text-gray-400 font-medium mb-1">Total Views</h3>
                    <p className="text-4xl font-bold">12.5K</p>
                </div>
            </div>
        </div>
    );
}
