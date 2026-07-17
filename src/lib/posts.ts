export const posts = [
  {
    slug: "first-post",
    title: "Folder structure and special files in Next.js",
    description: "Exploring the folder structure and special files in Next.js",
    component: () => import("../../content/blog/first-post.mdx"),
  },
  {
    slug: "second-post",
    title: "Building My Portfolio with Next.js and Tailwind CSS",
    description: "Continuing to learn Next.js and Tailwind CSS",
    component: () => import("../../content/blog/second-post.mdx"),
  },
];