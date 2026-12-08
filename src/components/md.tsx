"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** Renders content markdown (GFM tables, bold, lists) with reader styling. */
export function Md({ children }: { children: string }) {
  return (
    <div className="md-body text-[15px] leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto rounded-lg border">
              <table className="w-full border-collapse text-sm">{children}</table>
            </div>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-3 rounded-r-md border-l-4 border-teal-500/70 bg-teal-50/60 px-4 py-2 text-sm dark:bg-teal-950/40">
              {children}
            </blockquote>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
