"use client";

import React from "react";

export default function RichTextDisplay({
  content,
  className = "",
}: {
  content?: string | null;
  className?: string;
}) {
  if (!content) return null;

  return (
    <div
      className={`prose prose-sm max-w-none ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
