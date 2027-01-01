"use client";

import React from "react";

export default function BlogList({
  blogs,
  selectedBlogSlug,
  setSelectedBlogSlug,
  handleEditClick,
  handleDeleteClick,
}: {
  blogs: any[];
  selectedBlogSlug: string | null;
  setSelectedBlogSlug: (slug: string) => void;
  handleEditClick: (blog: any) => void;
  handleDeleteClick: (blog: any) => void;
}) {
  if (blogs.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-8 text-center text-gray-500">
        No blogs yet. Add your first post.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {blogs.map((blog) => {
        const isSelected = selectedBlogSlug === blog.slug;
        return (
          <div
            key={blog.slug}
            className={`bg-white border rounded-xl p-5 transition-colors ${
              isSelected ? "border-[#193B9D] shadow-sm ring-2 ring-[#193B9D]/10" : "border-gray-200"
            }`}
          >
            <button
              type="button"
              onClick={() => setSelectedBlogSlug(blog.slug)}
              className="w-full text-left cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      {blog.status}
                    </span>
                    {blog.featured && (
                      <span className="text-xs font-semibold uppercase tracking-wide text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[#0B1736]">{blog.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">/{blog.slug}</p>
                  <p className="text-sm text-gray-600 mt-3 line-clamp-2">
                    {blog.excerpt || "No excerpt added yet."}
                  </p>
                </div>
                {blog.heroImage ? (
                  <img
                    src={blog.heroImage}
                    alt={blog.title}
                    className="w-20 h-20 rounded-lg object-cover border border-gray-200"
                  />
                ) : null}
              </div>
            </button>
            <div className="flex gap-3 mt-4">
              <button
                type="button"
                onClick={() => handleEditClick(blog)}
                className="px-4 py-2 bg-[#193B9D] text-white rounded-lg text-sm font-semibold cursor-pointer hover:bg-[#153182]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDeleteClick(blog)}
                className="px-4 py-2 border border-red-200 text-red-600 rounded-lg text-sm font-semibold cursor-pointer hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
