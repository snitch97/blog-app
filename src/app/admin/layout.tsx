import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { LayoutDashboard, FileText, Settings, LogOut, Shield } from "lucide-react";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    if (!session || session.user.role !== 'admin') {
        // For now, if not admin, redirect home. 
        // Ideally, show an error page or redirect to login.
        redirect('/');
    }

    return (
        <div className="min-h-screen bg-background text-foreground flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/5 glass-panel h-screen sticky top-0 flex flex-col">
                <div className="p-6 border-b border-white/5 flex items-center gap-2">
                    <Shield className="text-primary size-6" />
                    <span className="text-xl font-bold tracking-tight">Admin<span className="text-primary">Panel</span></span>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition">
                        <LayoutDashboard className="size-5" /> Dashboard
                    </Link>
                    <Link href="/admin/blogs" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition">
                        <FileText className="size-5" /> Manage Blogs
                    </Link>
                    <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition">
                        <Settings className="size-5" /> Settings
                    </Link>
                </nav>

                <div className="p-4 border-t border-white/5">
                    <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition">
                        <LogOut className="size-5" /> Exit Admin
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
                <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-background/50 backdrop-blur-md sticky top-0 z-10">
                    <h2 className="font-semibold text-lg">Overview</h2>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-400">Welcome, {session.user.username}</span>
                        <div className="size-8 rounded-full bg-gradient-to-tr from-primary to-purple-500" />
                    </div>
                </header>
                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
