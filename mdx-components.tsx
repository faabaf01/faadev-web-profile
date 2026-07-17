import type { MDXComponents } from "mdx/types";

export function useMDXComponents(
  components: MDXComponents
): MDXComponents {
  return {
    h1: (props) => (
      <h1 className="text-5xl font-extrabold tracking-tight mb-8" {...props} />
    ),

    h2: (props) => (
      <h2 className="text-3xl font-bold mt-16 mb-6 border-b pb-2" {...props} />
    ),

    h3: (props) => (
      <h3 className="text-2xl font-semibold mt-10 mb-4" {...props} />
    ),

    p: (props) => <p className="leading-8 text-gray-700 mb-6" {...props} />,

    ul: (props) => <ul className="list-disc pl-6 space-y-2 mb-6" {...props} />,

    ol: (props) => (
      <ol className="list-decimal pl-6 space-y-2 mb-6" {...props} />
    ),

    blockquote: (props) => (
      <blockquote
        className="border-l-4 border-blue-500 pl-4 italic my-8"
        {...props}
      />
    ),

    a: (props) => <a className="text-blue-600 hover:underline" {...props} />,

    code: (props) => (
      <code
        className="bg-gray-100 rounded px-1 py-0.5 text-pink-600"
        {...props}
      />
    ),
    table: (props) => (
      <div className="overflow-x-auto my-8">
        <table className="w-full border-collapse text-sm" {...props} />
      </div>
    ),

    thead: (props) => <thead className="border-b bg-gray-100" {...props} />,

    th: (props) => (
      <th className="px-4 py-3 text-left font-semibold" {...props} />
    ),

    td: (props) => <td className="border-b px-4 py-3" {...props} />,

    tr: (props) => <tr className="hover:bg-gray-50" {...props} />,

    ...components,
  };
}