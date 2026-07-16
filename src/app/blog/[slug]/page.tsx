import { notFound } from "next/navigation";
import { posts } from "@/lib/posts";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;

  const post = posts.find(
    (post) => post.slug === slug
  );

  if (!post) {
    notFound();
  }

  const Post = (await post.component()).default;

  return (
    <>
      <header>
        <nav>
            <ul className="flex flex-row px-8 py-6 text-md text-gray-500 gap-4">
              <li>Home</li>
              <li>Blog</li>
              <li>About</li>
            </ul>
        </nav>

      </header>      
      <main className="min-h-screen px-6 py-16">
        <article className="mx-auto max-w-3xl">
          <Post />
        </article>
      </main>
    </>

  );
}