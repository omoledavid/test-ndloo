"use client";

import React from "react";

const mockPosts = [
  {
    id: 1,
    title: "How Ndloo is Revolutionizing Modern Dating",
    summary:
      "Explore how Ndloo connects singles across borders with innovative features like voice chat, location-based matching, and real-time gifting.",
    date: "July 15, 2025",
    author: "Ndloo Team",
  },
  {
    id: 2,
    title: "Your Data, Your Power: Privacy on Ndloo",
    summary:
      "Learn how we protect your personal information and why we’re committed to full transparency and user control.",
    date: "June 28, 2025",
    author: "Privacy & Policy",
  },
  {
    id: 3,
    title: "5 Tips to Improve Your Ndloo Profile",
    summary:
      "Maximize your match potential with these easy profile optimization tips from our community team.",
    date: "June 10, 2025",
    author: "Community",
  },
];

function Blog() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 text-white">
      <h1 className="text-3xl font-bold mb-8">Our Blog</h1>
      <div className="grid gap-8 md:grid-cols-2">
        {mockPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-xl shadow hover:shadow-md transition">
            <div className="p-6">
              <h2 className="text-xl text-red-800 font-semibold mb-2">
                {post.title}
              </h2>
              <p className="text-gray-600 text-sm mb-1">
                {post.date} — {post.author}
              </p>
              <p className="text-gray-700 mb-4">{post.summary}</p>
              <a
                href={`/blog/${post.id}`}
                className="text-primary hover:underline font-medium">
                Read more
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;
