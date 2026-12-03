"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity";
import { Search, ChevronDown, Calendar, ArrowRight, User } from "lucide-react";

// Format Sanity dates
const formatDate = dateString => {
  if (!dateString) return "";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

// Basic reading-time estimate
const calculateReadingTime = excerpt => {
  if (!excerpt) return 1;

  const wordCount = excerpt.trim().split(/\s+/).length;

  return Math.max(1, Math.ceil(wordCount / 200));
};

const Blog = ({ initialBlogs = [] }) => {
  const [category, setCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(5);

  const blogs = useMemo(() => {
    return initialBlogs.filter(post => {
      return post?._id && post?.title && post?.slug?.current;
    });
  }, [initialBlogs]);

  const categories = useMemo(() => {
    const categorySet = new Set();

    blogs.forEach(post => {
      post.categories?.forEach(categoryItem => {
        if (categoryItem?.title) {
          categorySet.add(categoryItem.title);
        }
      });
    });

    return ["All", ...Array.from(categorySet)];
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    let updatedBlogs = [...blogs];

    if (category !== "All") {
      updatedBlogs = updatedBlogs.filter(post =>
        post.categories?.some(categoryItem => categoryItem?.title === category)
      );
    }

    const normalizedSearchTerm = searchTerm.trim().toLowerCase();

    if (normalizedSearchTerm) {
      updatedBlogs = updatedBlogs.filter(post => {
        const searchableText = [
          post.title,
          post.excerpt,
          post.author?.name,
          ...(post.categories?.map(item => item?.title) || []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(normalizedSearchTerm);
      });
    }

    return updatedBlogs;
  }, [blogs, category, searchTerm]);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(2);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(3);
      } else {
        setVisibleCount(5);
      }
    };

    updateVisibleCount();

    window.addEventListener("resize", updateVisibleCount);

    return () => {
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, []);

  const visibleCategories = categories.slice(0, visibleCount);
  const extraCategories = categories.slice(visibleCount);

  const featuredPost = filteredBlogs[0] || null;
  const remainingPosts = filteredBlogs.slice(1);

  const handleCategoryClick = selectedCategory => {
    setCategory(selectedCategory);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setCategory("All");
  };

  return (
    <section id="blog" className="min-h-screen bg-[#FFFEF9] py-16 text-[#171714] sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Editorial page header */}
        <header className="mb-12 max-w-3xl sm:mb-16">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.16em] text-[#77766E]">
            NextCV Journal
          </p>

          <h1 className="font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Resume advice for
            <br />
            <span className="italic">your next chapter.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-[#66655E] sm:text-base">
            Practical guidance on resume writing, job applications and career development for Indian
            freshers and job seekers.
          </p>
        </header>

        {/* Search and categories */}
        <div className="mb-12 border-y border-[#DCD9D0] py-5 sm:mb-14">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="group relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77766E] transition-colors group-focus-within:text-[#171714]" />

              <input
                type="search"
                placeholder="Search articles"
                value={searchTerm}
                onChange={event => setSearchTerm(event.target.value)}
                aria-label="Search blog articles"
                className="w-full border-0 border-b border-[#DCD9D0] bg-transparent py-3 pl-7 pr-2 text-sm text-[#171714] placeholder:text-[#929087] outline-none transition-colors focus:border-[#171714]"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              {visibleCategories.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  aria-pressed={cat === category}
                  className={`relative py-2 text-sm transition-colors ${
                    cat === category
                      ? "font-medium text-[#171714]"
                      : "text-[#77766E] hover:text-[#171714]"
                  }`}
                >
                  {cat}

                  {cat === category && (
                    <span className="absolute inset-x-0 -bottom-px h-px bg-[#171714]" />
                  )}
                </button>
              ))}

              {extraCategories.length > 0 && (
                <div className="relative">
                  <select
                    aria-label="More blog categories"
                    onChange={event => handleCategoryClick(event.target.value)}
                    value={extraCategories.includes(category) ? category : ""}
                    className={`cursor-pointer appearance-none border-0 border-b bg-transparent py-2 pl-0 pr-6 text-sm outline-none transition-colors ${
                      extraCategories.includes(category)
                        ? "border-[#171714] font-medium text-[#171714]"
                        : "border-transparent text-[#77766E] hover:text-[#171714]"
                    }`}
                  >
                    <option value="" disabled>
                      More categories
                    </option>

                    {extraCategories.map(cat => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>

                  <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#77766E]" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Featured article */}
        {featuredPost && (
          <article className="mb-16 sm:mb-20">
            <Link
              href={`/blogs/${featuredPost.slug.current}`}
              className="group grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-[#F5F3EC]">
                {featuredPost.mainImage ? (
                  <Image
                    src={urlFor(featuredPost.mainImage).width(1200).height(800).url()}
                    alt={featuredPost.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm text-[#929087]">
                    Featured article
                  </div>
                )}
              </div>

              <div className="flex flex-col">
                <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#77766E]">
                  <span className="uppercase tracking-[0.14em]">Featured</span>

                  <span className="h-px w-5 bg-[#DCD9D0]" />

                  <span>{featuredPost.categories?.[0]?.title || "Career advice"}</span>
                </div>

                <h2 className="font-display text-3xl leading-tight tracking-tight transition-colors group-hover:text-[#66655E] sm:text-4xl">
                  {featuredPost.title}
                </h2>

                <p className="mt-5 line-clamp-3 text-sm leading-7 text-[#66655E] sm:text-base">
                  {featuredPost.excerpt}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#77766E]">
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(featuredPost.publishedAt || featuredPost._createdAt)}
                  </span>

                  <span className="h-1 w-1 rounded-full bg-[#BDB9AF]" />

                  <span>{calculateReadingTime(featuredPost.excerpt)} min read</span>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#DCD9D0] pt-5">
                  <div className="flex items-center gap-3">
                    <div className="relative h-8 w-8 overflow-hidden rounded-full bg-[#F0EEE7]">
                      {featuredPost.author?.image ? (
                        <Image
                          src={urlFor(featuredPost.author.image).width(100).height(100).url()}
                          alt={featuredPost.author?.name || "Article author"}
                          fill
                          sizes="32px"
                          className="object-cover"
                        />
                      ) : (
                        <User className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 text-[#929087]" />
                      )}
                    </div>

                    <span className="text-sm text-[#66655E]">
                      {featuredPost.author?.name || "NextCV Team"}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#171714]">
                    Read article
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          </article>
        )}

        {/* Article list */}
        {remainingPosts.length > 0 && (
          <div className="border-t border-[#DCD9D0]">
            <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2 lg:grid-cols-3">
              {remainingPosts.map((post, index) => (
                <article key={post._id} className="border-b border-[#DCD9D0] py-8 sm:py-9">
                  <Link href={`/blogs/${post.slug.current}`} className="group flex h-full flex-col">
                    <div className="relative mb-6 aspect-16/10 overflow-hidden bg-[#F5F3EC]">
                      {post.mainImage ? (
                        <Image
                          src={urlFor(post.mainImage).width(600).height(338).url()}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-sm text-[#929087]">
                          Article
                        </div>
                      )}
                    </div>

                    <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#77766E]">
                      <span>{post.categories?.[0]?.title || "Career advice"}</span>

                      <span className="h-1 w-1 rounded-full bg-[#BDB9AF]" />

                      <span>{formatDate(post.publishedAt || post._createdAt)}</span>
                    </div>

                    <h2 className="font-display text-2xl leading-snug tracking-tight transition-colors group-hover:text-[#66655E]">
                      {post.title}
                    </h2>

                    <p className="mt-4 line-clamp-3 flex-1 text-sm leading-6 text-[#66655E]">
                      {post.excerpt}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-[#DCD9D0] pt-4">
                      <span className="text-xs text-[#77766E]">
                        {post.author?.name || "NextCV Team"}
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171714]">
                        Read
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Empty state */}
        {filteredBlogs.length === 0 && (
          <div className="border-y border-[#DCD9D0] py-16 text-center sm:py-20">
            <Search className="mx-auto mb-5 h-6 w-6 text-[#929087]" />

            <h2 className="font-display text-2xl tracking-tight">No articles found</h2>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#66655E]">
              We couldn&apos;t find any articles matching your search. Try different keywords or
              categories.
            </p>

            {(searchTerm || category !== "All") && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 border-b border-[#171714] pb-1 text-sm font-medium text-[#171714] transition-colors hover:text-[#66655E]"
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;
