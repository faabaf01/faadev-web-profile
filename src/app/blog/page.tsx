import Link from "next/link";
import { posts } from "@/lib/posts";

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-2xl py-16">
      <h1 className="text-5xl font-bold mb-10">
        Blog
      </h1>

      {posts.map((post) => (
        <Link
        key={post.slug}
        href={`/blog/${post.slug}`}
        className="group block rounded-2xl border border-stone-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-xl"
      >
        <h2 className="text-2xl font-bold group-hover:text-blue-500">
          {post.title}
        </h2>

        <p className="mt-2 text-stone-600">
          {post.description}
        </p>

        <span className="mt-6 inline-flex items-center text-sm font-medium text-blue-600">
          Read article →
        </span>
      </Link>
      ))}
    </main>
  );
}