import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MessageContent({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: ({ href, children }) => <a href={href} target="_blank" rel="noreferrer" className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-800">{children}</a>,
        code: ({ className, children }) => {
          const isBlock = Boolean(className);
          return isBlock ? <code className={`${className ?? ""} block min-w-max p-4 text-[13px] leading-6 text-stone-100`}>{children}</code> : <code className="rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[0.9em] text-stone-800">{children}</code>;
        },
        pre: ({ children }) => <pre className="my-3 max-w-full overflow-x-auto rounded-lg bg-stone-900">{children}</pre>,
        p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
        ul: ({ children }) => <ul className="mb-3 list-disc space-y-1 pl-5 last:mb-0">{children}</ul>,
        ol: ({ children }) => <ol className="mb-3 list-decimal space-y-1 pl-5 last:mb-0">{children}</ol>,
        h1: ({ children }) => <h1 className="mb-3 text-xl font-semibold tracking-tight">{children}</h1>,
        h2: ({ children }) => <h2 className="mb-2 text-lg font-semibold tracking-tight">{children}</h2>,
        h3: ({ children }) => <h3 className="mb-2 font-semibold">{children}</h3>,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
