
import Link from "next/link";
import connectToDatabase from "@/Lib/mongodb";
import Blog from "@/models/Blog";
import { IBlog } from "@/types";
import { ArrowRight, Sparkles, User, LogOut, LayoutDashboard } from "lucide-react"; // Added icons
import { auth, signOut } from "@/auth"; // Import auth

async function getBlogs() {
  await connectToDatabase;
  const blogs = await Blog.find({ isPublished: true })
    .populate("author", "username")
    .sort({ createdAt: -1 });
  return blogs;
}

export default async function Home() {
  const blogs = await getBlogs();
  const session = await auth(); // Get session

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 glass-panel border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="size-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">BlogAI</span>
          </Link>
          <div className="flex gap-4 items-center">
            {session ? (
              <div className="flex items-center gap-4 animate-in fade-in">
                <span className="text-sm text-gray-400 hidden sm:block">Hi, {session.user?.username}</span>
                {session.user?.role === 'admin' && (
                  <Link href="/admin" className="p-2 text-gray-400 hover:text-white transition" title="Dashboard">
                    <LayoutDashboard className="size-5" />
                  </Link>
                )}
                <form action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}>
                  <button type="submit" className="p-2 text-gray-400 hover:text-red-400 transition" title="Sign Out">
                    <LogOut className="size-5" />
                  </button>
                </form>
                <div className="size-8 rounded-full bg-gradient-to-tr from-primary to-purple-500" />
              </div>
            ) : (
              <>
                <Link href="/login" className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition">
                  Login
                </Link>
                <Link href="/register" className="px-4 py-2 text-sm font-medium bg-primary hover:bg-violet-600 text-white rounded-full transition shadow-lg shadow-primary/20">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-6 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            New Generation of Blogging
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
            Experience the <br />
            <span className="gradient-text">Future of Content</span>
          </h1>

          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Create, share, and discover amazing content in a platform designed for the AI era. Beautifully crafted, improved by intelligence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition flex items-center justify-center gap-2">
              Start Writing <ArrowRight className="size-4" />
            </Link>
            <Link href="#latest" className="px-8 py-4 glass-panel text-white font-semibold rounded-full hover:bg-white/10 transition">
              Explore Posts
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <main id="latest" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-3">
          <Sparkles className="text-primary" /> Latest Stories
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.length === 0 ? (
            <div className="col-span-full text-center py-20 glass-panel rounded-2xl">
              <p className="text-gray-400 text-lg">No stories yet. Be the first to write one!</p>
            </div>
          ) : (
            blogs.map((blog: IBlog) => (
              <Link key={String(blog._id)} href={`/blog/${String(blog._id)}`} className="group">
                <div className="glass-panel p-6 rounded-2xl h-full hover:border-primary/50 transition duration-300 flex flex-col relative overflow-hidden group-hover:-translate-y-1">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

                  {blog.tags && blog.tags.length > 0 && (
                    <div className="flex gap-2 mb-4">
                      {blog.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-xs font-medium px-2 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <h3 className="text-xl font-bold mb-3 text-gray-100 group-hover:text-primary transition-colors line-clamp-2">
                    {blog.title}
                  </h3>

                  <p className="text-gray-400 mb-6 flex-grow line-clamp-3 leading-relaxed">
                    {blog.content.substring(0, 100)}...
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-white/5">
                    <span className="flex items-center gap-2">
                      <div className="size-6 rounded-full bg-gradient-to-tr from-primary to-purple-500" />
                      {(blog.author as any).username || 'Unknown'}
                    </span>
                    <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </main>

      <footer className="border-t border-white/5 py-10 bg-black/50">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} BlogAI. All rights reserved. Design inspired by RyterAI.
        </div>
      </footer>
    </div>
  );
}
