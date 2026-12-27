import { defineMdastPlugin } from "satteri";

export const shiftBlogHeadings = defineMdastPlugin({
  name: "shift-blog-headings",
  heading(node) {
    const { depth, type, ...rest } = node;
    switch (depth) {
      case 1:
        return { ...rest, type, depth: 3 };
      case 2:
        return { ...rest, type, depth: 4 };
      case 3:
        return { ...rest, type, depth: 5 };
      case 4:
        return { ...rest, type, depth: 6 };
      default:
        return {
          ...rest,
          type: "strong",
        };
    }
  },
});
