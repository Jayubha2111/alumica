import type { Metadata } from "next";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { BlogCard } from "@/src/components/blogs/BlogCard";
import { blogPosts } from "@/src/data/blogs";

export const metadata: Metadata = {
  title: "Blog | Alumica PVC World",
  description: "Tips and guides on WPC furniture, UPVC doors and material choices, from Alumica PVC World.",
};

export default function BlogsPage() {
  return (
    <section className="py-16">
      <div className="container-wide">
        <SectionHeading
          align="center"
          eyebrow="Resources"
          title="Guides on materials that matter"
          description="Practical advice on choosing and maintaining WPC and UPVC products in Indian homes."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
