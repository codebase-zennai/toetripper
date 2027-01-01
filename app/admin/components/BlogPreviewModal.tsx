"use client";

import React from "react";
import RichTextDisplay from "@/app/components/RichTextDisplay";

export default function BlogPreviewModal({
  blog,
  onClose,
}: {
  blog: any;
  onClose: () => void;
}) {
  if (!blog) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex flex-col">
      <div className="w-full bg-[#F4A300] text-[#0B1736] text-sm font-semibold py-2.5 px-6 text-center">
        This is a preview of your blog post.
      </div>

      <div className="flex items-center justify-end p-4 bg-white border-b border-gray-200">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 bg-[#193B9D] text-white rounded-lg text-sm font-medium cursor-pointer hover:bg-[#153182]"
        >
          Close Preview
        </button>
      </div>

      <div className="overflow-y-auto bg-white flex-1 p-6 md:p-12">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#193B9D]/10 text-[#193B9D]">
              {blog.category || "Travel"}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-[#0B1736]">
              {blog.title || "Untitled Blog Post"}
            </h1>
            <p className="text-lg text-slate-600">
              {blog.excerpt || "Add an excerpt to preview it here."}
            </p>
            <div className="flex items-center gap-3 pt-2">
              {blog.authorAvatar && (
                <img
                  alt={blog.authorName || "Author"}
                  src={blog.authorAvatar}
                  className="w-10 h-10 rounded-full object-cover"
                />
              )}
              <span className="font-semibold text-sm text-[#0B1736]">
                {blog.authorName || "Toe Tripper"}
              </span>
            </div>
          </div>

          {blog.heroImage && (
            <div className="w-full h-80 md:h-[450px] rounded-2xl overflow-hidden shadow-lg">
              <img
                src={blog.heroImage}
                alt={blog.title || "Hero image"}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="pt-6">
            <RichTextDisplay
              content={
                blog.contentHtml ||
                "<p>No content yet. Start writing in the editor.</p>"
              }
              className="prose prose-lg max-w-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
