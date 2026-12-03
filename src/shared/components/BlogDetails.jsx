"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Linkedin,
  Link as LinkIcon,
  Twitter,
  ArrowUp,
  User,
  Check,
  ChevronRight,
} from "lucide-react";

import { urlFor } from "@/sanity";
import { PortableText } from "next-sanity";
import Loading from "@/app/loading";
import Link from "next/link";

// --- Helper Functions ---
const estimateReadingTime = text => {
  const wordsPerMinute = 200;
  let wordCount = 0;

  if (text) {
    text.forEach(block => {
      if (block.children) {
        block.children.forEach(child => {
          if (child.text) {
            wordCount += child.text.split(/\s+/).length;
          }
        });
      }
    });
  }

  return Math.max(1, Math.round(wordCount / wordsPerMinute));
};

const ErrorDisplay = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#FFFEF9] px-5 py-20 text-center">
    <div className="mb-6 flex h-14 w-14 items-center justify-center border border-[#DCD9D0] text-[#77766E]">
      <LinkIcon className="h-6 w-6" />
    </div>

    <h2 className="font-display text-3xl tracking-tight text-[#171714]">Unable to load article</h2>

    <p className="mt-4 max-w-md text-sm leading-7 text-[#66655E]">
      We&apos;re having trouble retrieving this content. The article might have been moved or
      deleted.
    </p>

    <div className="mt-8 flex flex-wrap justify-center gap-5">
      <button
        onClick={() => window.location.reload()}
        className="bg-[#171714] px-6 py-3 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
      >
        Try again
      </button>

      <Link
        href="/blogs"
        className="border-b border-[#171714] px-1 py-3 text-sm font-medium text-[#171714] transition-colors hover:text-[#66655E]"
      >
        Back to journal
      </Link>
    </div>
  </div>
);

// --- Custom Portable Text Components ---
const ptComponents = {
  types: {
    image: ({ value }) => (
      <figure className="my-10 sm:my-14">
        <div className="relative aspect-video w-full overflow-hidden bg-[#F5F3EC]">
          <Image
            src={urlFor(value).width(1200).url()}
            alt={value.alt || "Blog image"}
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-cover"
          />
        </div>

        {value.caption && (
          <figcaption className="mt-4 text-center text-xs leading-6 text-[#77766E]">
            {value.caption}
          </figcaption>
        )}
      </figure>
    ),
  },

  block: {
    h2: ({ children = "" }) => {
      const id = String(children[0])?.toLowerCase().replace(/\s+/g, "-") || "";

      return (
        <h2
          id={id}
          className="mb-5 mt-14 scroll-mt-24 font-display text-3xl leading-tight tracking-tight text-[#171714] sm:mb-6 sm:mt-16 sm:text-4xl"
        >
          {children}
        </h2>
      );
    },

    h3: ({ children }) => {
      const text = String(children[0] || children);
      const id = text?.toLowerCase()?.replace(/\s+/g, "-");

      return (
        <h3
          id={id}
          className="mb-4 mt-10 scroll-mt-24 font-display text-2xl leading-snug tracking-tight text-[#171714] sm:mt-12"
        >
          {children}
        </h3>
      );
    },

    blockquote: ({ children }) => (
      <blockquote className="my-10 border-l-2 border-[#171714] py-2 pl-6 text-xl italic leading-relaxed text-[#4F4E48] sm:my-12 sm:pl-8 sm:text-2xl">
        {children}
      </blockquote>
    ),

    normal: ({ children }) => (
      <p className="mb-6 text-base leading-8 text-[#55544E] sm:text-[17px] sm:leading-[1.9]">
        {children}
      </p>
    ),
  },

  list: {
    bullet: ({ children }) => <ul className="mb-8 space-y-3 pl-0">{children}</ul>,

    number: ({ children }) => (
      <ol className="mb-8 list-decimal space-y-3 pl-6 text-base leading-8 text-[#55544E] sm:text-[17px]">
        {children}
      </ol>
    ),
  },

  listItem: ({ children }) => (
    <li className="flex items-start gap-3 text-base leading-8 text-[#55544E] sm:text-[17px]">
      <span className="mt-3.25 h-1.5 w-1.5 shrink-0 bg-[#929087]" />
      <span>{children}</span>
    </li>
  ),

  marks: {
    link: ({ children, value }) => {
      const rel = !value.href.startsWith("/") ? "noreferrer noopener" : undefined;

      return (
        <a
          href={value.href}
          rel={rel}
          className="font-medium text-[#171714] underline decoration-[#BDB9AF] underline-offset-4 transition-colors hover:decoration-[#171714]"
        >
          {children}
        </a>
      );
    },
  },
};

// --- Main Component ---
const BlogDetails = ({ slug, initialData }) => {
  const router = useRouter();

  const [blog, setBlog] = useState(initialData || null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(!initialData);
  const [error, setError] = useState(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [toc, setToc] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;

      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;

      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (blog?.body) {
      const fetchData = async () => {
        const headings = blog.body
          .filter(
            block => block._type === "block" && (block.style === "h2" || block.style === "h3")
          )
          .map(block => ({
            text: block.children[0]?.text,
            id: block.children[0]?.text?.toLowerCase().replace(/\s+/g, "-"),
            level: block.style === "h2" ? 2 : 3,
          }));

        setToc(headings);
      };

      fetchData();
    }
  }, [blog]);

  useEffect(() => {
    if (copySuccess) {
      const timer = setTimeout(() => {
        setCopySuccess(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [copySuccess]);

  const formattedDate = () => {
    if (!blog?._createdAt) return "";

    return new Date(blog._createdAt).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const readingTime = () => {
    if (!blog) return "0";

    if (typeof blog.estimatedReadTime === "number" && blog.estimatedReadTime > 0) {
      return Math.max(1, Math.round(blog.estimatedReadTime));
    }

    return Math.max(1, Math.round(estimateReadingTime(blog.body)));
  };

  const handleShare = platform => {
    const currentUrl = window.location.href;
    const title = blog?.title || "Great resume article";
    const hashtags = "resume";
    let shareUrl;

    switch (platform) {
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
          currentUrl
        )}&text=${encodeURIComponent(title)}&hashtags=${encodeURIComponent(hashtags)}`;
        break;

      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
          currentUrl
        )}`;
        break;

      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
        break;

      case "copy":
        navigator.clipboard.writeText(currentUrl).then(() => setCopySuccess(true));
        return;

      default:
        return;
    }

    window.open(shareUrl, "_blank", "width=600,height=450");
  };

  if (isLoading) return <Loading />;
  if (error || !blog) return <ErrorDisplay />;

  return (
    <div className="min-h-screen bg-[#FFFEF9] text-[#171714] selection:bg-[#EAE7DE] selection:text-[#171714]">
      {/* Reading progress */}
      <div className="fixed left-0 top-0 z-50 h-0.5 w-full bg-[#EAE8E0]">
        <div
          className="h-full bg-[#171714] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-8 lg:px-10 lg:pt-12">
        {/* Back navigation */}
        <div className="mb-10 sm:mb-14">
          <button
            onClick={() => router.back()}
            className="group inline-flex items-center gap-3 text-sm text-[#77766E] transition-colors hover:text-[#171714]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to articles
          </button>
        </div>

        {/* Article header */}
        <header className="mb-12 max-w-5xl sm:mb-16">
          <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-xs text-[#77766E]">
            <span className="uppercase tracking-[0.15em]">
              {blog.categories?.[0]?.title || "Career advice"}
            </span>

            <span className="h-px w-5 bg-[#DCD9D0]" />

            <span className="inline-flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5" />
              {formattedDate()}
            </span>

            <span className="h-px w-5 bg-[#DCD9D0]" />

            <span className="inline-flex items-center gap-2">
              <Clock className="h-3.5 w-3.5" />
              {readingTime()} min read
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
            {blog.title}
          </h1>

          {blog.excerpt && (
            <p className="mt-7 max-w-3xl text-base leading-7 text-[#66655E] sm:text-lg sm:leading-8">
              {blog.excerpt}
            </p>
          )}
        </header>

        {/* Hero image */}
        {blog.mainImage && (
          <div className="relative mb-16 aspect-video w-full overflow-hidden bg-[#F5F3EC] sm:mb-20">
            <Image
              src={urlFor(blog.mainImage).width(1600).format("webp").auto("format").url()}
              alt={blog.title}
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
              priority
              unoptimized={true}
            />
          </div>
        )}

        {/* Article and sidebar */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Main article */}
          <main className="min-w-0 lg:col-span-8">
            <article className="max-w-3xl">
              <Suspense
                fallback={
                  <div className="animate-pulse space-y-8">
                    <div className="h-5 w-3/4 bg-[#F0EEE7]" />
                    <div className="h-40 w-full bg-[#F0EEE7]" />
                  </div>
                }
              >
                <PortableText value={blog.body} components={ptComponents} />
              </Suspense>
            </article>

            {/* Article sharing */}
            <div className="mt-16 border-t border-[#DCD9D0] pt-7 sm:mt-20 sm:pt-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="text-sm text-[#77766E]">Share this article</span>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleShare("twitter")}
                      aria-label="Share on Twitter"
                      className="text-[#77766E] transition-colors hover:text-[#171714]"
                    >
                      <Twitter className="h-4 w-4" />
                    </button>

                    <button
                      onClick={() => handleShare("linkedin")}
                      aria-label="Share on LinkedIn"
                      className="text-[#77766E] transition-colors hover:text-[#171714]"
                    >
                      <Linkedin className="h-4 w-4" />
                    </button>

                    <button
                      onClick={() => handleShare("copy")}
                      aria-label="Copy article link"
                      className="inline-flex items-center gap-2 text-[#77766E] transition-colors hover:text-[#171714]"
                    >
                      {copySuccess ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <LinkIcon className="h-4 w-4" />
                      )}

                      {copySuccess && <span className="text-xs">Copied</span>}
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="inline-flex items-center gap-2 self-start text-sm text-[#77766E] transition-colors hover:text-[#171714] sm:self-auto"
                >
                  <ArrowUp className="h-4 w-4" />
                  Back to top
                </button>
              </div>
            </div>
          </main>

          {/* Sidebar */}
          <aside className="min-w-0 lg:col-span-4">
            <div className="space-y-12 lg:sticky lg:top-24">
              {/* Table of contents */}
              {toc.length > 0 && (
                <div className="border-t border-[#DCD9D0] pt-6">
                  <h2 className="mb-6 text-xs font-medium uppercase tracking-[0.15em] text-[#77766E]">
                    In this article
                  </h2>

                  <nav className="space-y-4">
                    {toc.map((heading, index) => (
                      <a
                        key={index}
                        href={`#${heading.id}`}
                        className={`block text-sm leading-6 transition-colors hover:text-[#171714] ${
                          heading.level === 3 ? "pl-4 text-[#77766E]" : "text-[#4F4E48]"
                        }`}
                      >
                        {heading.text}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* Author */}
              <div className="border-t border-[#DCD9D0] pt-6">
                <h2 className="mb-6 text-xs font-medium uppercase tracking-[0.15em] text-[#77766E]">
                  Written by
                </h2>

                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-[#F0EEE7]">
                    {blog.author?.image ? (
                      <Image
                        src={urlFor(blog.author.image)
                          .width(128)
                          .format("webp")
                          .auto("format")
                          .url()}
                        alt={blog.author.name || "Article author"}
                        fill
                        sizes="56px"
                        className="object-cover"
                        unoptimized={true}
                      />
                    ) : (
                      <User className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-[#929087]" />
                    )}
                  </div>

                  <div>
                    <h3 className="font-medium text-[#171714]">
                      {blog.author?.name || "NextCV Team"}
                    </h3>

                    <p className="mt-1 text-xs text-[#77766E]">NextCV Journal</p>
                  </div>
                </div>

                {blog.author?.bio && (
                  <p className="mt-5 text-sm leading-7 text-[#66655E]">{blog.author.bio}</p>
                )}

                <Link
                  href="/blogs"
                  className="mt-6 inline-flex items-center gap-2 border-b border-[#171714] pb-1 text-sm font-medium text-[#171714] transition-colors hover:text-[#66655E]"
                >
                  View all articles
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Resume builder CTA */}
              <div className="border-t border-[#DCD9D0] pt-6">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-[#77766E]">
                  Ready for your next step?
                </p>

                <h2 className="font-display text-2xl leading-snug tracking-tight text-[#171714]">
                  Turn your experience into a clear resume.
                </h2>

                <p className="mt-4 text-sm leading-6 text-[#66655E]">
                  Build your resume for free, then choose a one-time download when you&apos;re
                  ready.
                </p>

                <Link
                  href="/"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#171714] px-5 py-3.5 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
                >
                  Build your resume
                  <ChevronRight className="h-4 w-4" />
                </Link>

                <p className="mt-3 text-center text-xs text-[#77766E]">
                  Free to build · One-time payment · No subscription
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Related articles */}
        {relatedPosts.length > 0 && (
          <section className="mt-20 border-t border-[#DCD9D0] pt-12 sm:mt-28 sm:pt-16">
            <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-[#77766E]">
                  Keep reading
                </p>

                <h2 className="font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                  More from the journal
                </h2>
              </div>

              <Link
                href="/blogs"
                className="hidden items-center gap-2 text-sm font-medium text-[#171714] transition-colors hover:text-[#66655E] sm:inline-flex"
              >
                All articles
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-x-8 md:grid-cols-3">
              {relatedPosts.map(post => (
                <Link
                  key={post.slug.current}
                  href={`/blogs/${post.slug.current}`}
                  className="group border-t border-[#DCD9D0] py-7"
                >
                  <div className="relative mb-5 aspect-16/10 overflow-hidden bg-[#F5F3EC]">
                    {post.mainImage && (
                      <Image
                        src={urlFor(post.mainImage).width(600).format("webp").auto("format").url()}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        unoptimized={true}
                      />
                    )}
                  </div>

                  <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-[#77766E]">
                    <span>
                      {new Date(post._createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>

                    <span className="h-1 w-1 rounded-full bg-[#BDB9AF]" />

                    <span>{post.author?.name || "NextCV Team"}</span>
                  </div>

                  <h3 className="font-display text-2xl leading-snug tracking-tight transition-colors group-hover:text-[#66655E]">
                    {post.title}
                  </h3>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#171714]">
                    Read article
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default BlogDetails;
