"use client"

import { useState } from "react";

// This is where you will write your blog posts!
// Newest posts go at the TOP of the array.
// For LinkedIn posts, set linkedinUrl (and optionally linkedinHeight).
// For written posts, set content instead.
const blogPosts: {
  id: number;
  title: string;
  date: string;
  summary: string;
  content?: React.ReactNode;
  linkedinUrl?: string;
  linkedinHeight?: number;
}[] = [
  {
    id: 11,
    title: "LinkedIn Post",
    date: "August 11, 2026",
    summary: "Shared on LinkedIn.",
    linkedinUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7493005146419798016",
    linkedinHeight: 857,
  },
  {
    id: 10,
    title: "LinkedIn Post",
    date: "August 7, 2026",
    summary: "Shared on LinkedIn.",
    linkedinUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7493002682295623680",
    linkedinHeight: 1025,
  },
  {
    id: 9,
    title: "LinkedIn Post",
    date: "June 26, 2026",
    summary: "Shared on LinkedIn.",
    linkedinUrl: "https://www.linkedin.com/embed/feed/update/urn:li:share:7476452608426151936",
    linkedinHeight: 920,
  },
  {
    id: 8,
    title: "LinkedIn Post",
    date: "June 12, 2026",
    summary: "Shared on LinkedIn.",
    linkedinUrl: "https://www.linkedin.com/embed/feed/update/urn:li:share:7476449661856440320",
    linkedinHeight: 857,
  },
  {
    id: 7,
    title: "LinkedIn Post",
    date: "June 10, 2026",
    summary: "Shared on LinkedIn.",
    linkedinUrl: "https://www.linkedin.com/embed/feed/update/urn:li:share:7476448049310130177",
    linkedinHeight: 815,
  },
  {
    id: 6,
    title: "LinkedIn Post",
    date: "April 27, 2026",
    summary: "Shared on LinkedIn.",
    linkedinUrl: "https://www.linkedin.com/embed/feed/update/urn:li:share:7454549870096519168",
    linkedinHeight: 728,
  },
  {
    id: 5,
    title: "LinkedIn Post",
    date: "April 11, 2026",
    summary: "Shared on LinkedIn.",
    linkedinUrl: "https://www.linkedin.com/embed/feed/update/urn:li:share:7448932626708611072",
    linkedinHeight: 675,
  },
  {
    id: 4,
    title: "LinkedIn Post",
    date: "April 1, 2026",
    summary: "Shared on LinkedIn.",
    linkedinUrl: "https://www.linkedin.com/embed/feed/update/urn:li:share:7445181085472198656",
    linkedinHeight: 745,
  }
];

export default function BlogPage() {
  const [expandedPostIds, setExpandedPostIds] = useState<number[]>(
    blogPosts.map((post) => post.id)
  );

  const togglePost = (id: number) => {
    setExpandedPostIds((prev) =>
      prev.includes(id)
        ? prev.filter((postId) => postId !== id) // close it
        : [...prev, id]                          // open it
    );
  };

  return (
    <div className="animate-fadeIn">
      <section>
        {/* Matching Header */}
        <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b-2 border-blue-500 inline-block pb-2">
          Blog & Write-ups
        </h2>

        <p className="text-gray-700 mb-8 leading-relaxed text-lg max-w-3xl">
          A collection of short essays, blog posts, and other recent written material. Documentation is important! I want to share my thoughts and reflections on the field as I continue to learn and grow. The knowledge barrier has never been smaller and its time to share and learn together.
        </p>

        {/* Blog Posts Grid: 1 column on small screens, 2 on large screens.
            items-start keeps each card its own height instead of stretching. */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {blogPosts.map((post) => {
            const isExpanded = expandedPostIds.includes(post.id);

            return (
              <div
                key={post.id}
                className={`bg-white rounded-xl border transition-all duration-300 shadow-sm overflow-hidden ${isExpanded ? 'border-blue-300 ring-1 ring-blue-100' : 'border-gray-200 hover:border-blue-200 hover:shadow-md cursor-pointer'}`}
              >
                {/* Clickable Header Area */}
                <div
                  className="p-6 pb-4 cursor-pointer"
                  onClick={() => togglePost(post.id)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{post.title}</h3>
                    <span className="text-sm font-medium text-gray-500 whitespace-nowrap ml-4">
                      {post.date}
                    </span>
                  </div>

                  {/* Show summary only if the post is CLOSED */}
                  {!isExpanded && (
                    <p className="text-gray-600 mt-2">{post.summary}</p>
                  )}

                  {/* Read More / Read Less Toggle Indicator */}
                  <div className="mt-4 text-blue-600 font-semibold text-sm flex items-center gap-1">
                    {isExpanded ? "Close post" : "Read full post"}
                    <span className="text-lg leading-none">{isExpanded ? "↑" : "↓"}</span>
                  </div>
                </div>

                {/* Expanded Content Area (Only renders if isExpanded is true) */}
                {isExpanded && (
                  <div className="p-6 pt-0 border-t border-gray-100 bg-gray-50/50 mt-2 text-gray-800 leading-relaxed">
                    <div className="mt-4">
                      {post.linkedinUrl ? (
                        <iframe
                          src={post.linkedinUrl}
                          height={post.linkedinHeight ?? 600}
                          width="100%"
                          frameBorder="0"
                          allowFullScreen
                          title={post.title}
                          className="w-full max-w-[504px] mx-auto block rounded-lg bg-white"
                        />
                      ) : (
                        post.content
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
