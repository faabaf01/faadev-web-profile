export const posts = [
  {
    slug: "first-post",
    title: "My First Blog",
    description: "Learning Next.js and MDX",
    component: () =>
      import("../../content/blog/first-post.mdx"),
  },
];