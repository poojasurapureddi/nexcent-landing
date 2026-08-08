import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import blog from "@/data/blog.json";
import type { BlogContent } from "@/lib/types";

const content = blog as BlogContent;

export default function Blog() {
  return (
    <section id="faq" className="py-20">
      <div className="section-container text-center">
        <h2 className="text-3xl font-bold text-ink sm:text-4xl">{content.heading}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-ink-soft">{content.subheading}</p>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {content.posts.map((post, index) => (
            <Link
              key={`${post.title}-${index}`}
              href={post.href}
              className="group block text-left"
            >
              <div className="relative">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={400}
                  height={260}
                  className="h-56 w-full rounded-xl2 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="relative -mt-16 ml-6 mr-6 rounded-xl2 bg-surface p-6 shadow-card">
                  <h3 className="text-lg font-semibold leading-snug text-ink">{post.title}</h3>
                  <span className="mt-4 flex items-center gap-2 text-sm font-semibold text-brand">
                    {post.readMoreLabel}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
