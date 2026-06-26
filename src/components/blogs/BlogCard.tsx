import Image from "next/image";
import { CalendarDays, Clock, ArrowRight } from "lucide-react";
import type { BlogPost } from "../../data/blogs";

export function BlogCard({ post }: { post: BlogPost }) {
  const date = new Date(post.date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="card flex flex-col overflow-hidden">
      <div className="relative aspect-[16/10]">
        <Image src={post.image} alt={post.title} fill className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-4 text-xs text-primary-600/60 dark:text-secondary-300/50">
          <span className="flex items-center gap-1">
            <CalendarDays size={14} /> {date}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={14} /> {post.readTime}
          </span>
        </div>
        <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-primary-900 dark:text-secondary-100">
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-primary-700/70 dark:text-secondary-300/60">
          {post.excerpt}
        </p>
        <button
          type="button"
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-700 transition-colors hover:text-accent-500 dark:text-secondary-100 dark:hover:text-accent-300"
        >
          Read More <ArrowRight size={14} />
        </button>
      </div>
    </article>
  );
}
