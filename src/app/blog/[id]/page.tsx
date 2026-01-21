import Link from "next/link";
import { notFound } from "next/navigation";
import connectToDatabase from "@/Lib/mongodb";
import Blog from "@/models/Blog";
import { IBlog } from "@/types";
import { auth } from "@/auth";

async function getBlog(id: string) {
    try {
        await connectToDatabase;
        const blog = await Blog.findById(id).populate("author", "username");
        if (!blog) return null;
        return blog;
    } catch (error) {
        return null;
    }
}

export default async function BlogPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const blog = await getBlog(id);
    const session = await auth();

    if (!blog) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
            <header className="fixed top-0 w-full z-50 glass-panel border-b border-white/5">
                <div className="max-w-3xl mx-auto px-6 h-16 flex items-center">
                    <Link href="/" className="text-sm font-medium text-gray-300 hover:text-white transition flex items-center gap-2">
                        &larr; Back to Home
                    </Link>
                </div>
            </header>

            <main className="max-w-3xl mx-auto pt-32 pb-20 px-6">
                <article className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="mb-8">
                        <div className="flex gap-2 mb-6">
                            {blog.tags && blog.tags.map((tag: string) => (
                                <span key={tag} className="text-xs font-semibold px-2 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                                    #{tag}
                                </span>
                            ))}
                        </div>

                        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
                            {blog.title}
                        </h1>

                        <div className="flex items-center gap-4 text-gray-400 text-sm py-6 border-b border-white/10">
                            <div className="flex items-center gap-2">
                                <div className="size-8 rounded-full bg-gradient-to-tr from-primary to-purple-500" />
                                <span className="font-semibold text-gray-200">{(blog.author as any).username || 'Unknown'}</span>
                            </div>
                            <span>&bull;</span>
                            <time>{new Date(blog.createdAt).toLocaleDateString()}</time>
                        </div>
                    </div>

                    <div className="prose prose-invert max-w-none prose-lg prose-p:text-gray-300 prose-headings:text-gray-100 prose-a:text-primary hover:prose-a:text-primary/80">
                        {blog.content.split('\n').map((paragraph: string, index: number) => (
                            <p key={index} className="mb-6 leading-relaxed">{paragraph}</p>
                        ))}
                    </div>
                </article>

                {/* Interaction Section */}
                <div className="mt-20 pt-10 border-t border-white/10">
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">Comments</h3>
                    {session ? (
                        <div className="glass-panel p-8 rounded-xl text-center">
                            <p className="text-gray-400">Comments coming soon...</p>
                        </div>
                    ) : (
                        <div className="glass-panel p-8 rounded-xl text-center">
                            <p className="text-gray-400 mb-4">Join the conversation.</p>
                            <Link href="/login" className="px-6 py-2 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition">
                                Login to Comment
                            </Link>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
