export const posts = [
  {
    slug: "first-post",
    title: "Understanding MDX in Next.js",
    description: "Learning Next.js and MDX",
    component: () => import("../../content/blog/first-post.mdx"),
  },
  {
    slug: "second-post",
    title: "Building My Portfolio with Next.js and Tailwind CSS",
    description: "Continuing to learn Next.js and Tailwind CSS",
    component: () => import("../../content/blog/second-post.mdx"),
  },
];