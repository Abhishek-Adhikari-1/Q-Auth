import { useState } from "react";

// -------------------- Types --------------------
export type PostStatus = "published" | "scheduled" | "failed";

export interface Post {
  id: number;
  title: string;
  description: string;
  images: string[];
  tags: string[];
  platforms: string[];
  status: PostStatus;
  createdAt: string;
  publishedAt?: string;
  scheduledFor?: string;
}

// -------------------- Hooks --------------------
export const usePostsStore = () => {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: "New Product Launch",
      description: "Excited to announce our latest innovation in tech!",
      images: ["https://via.placeholder.com/300x200"],
      tags: ["#innovation", "#tech", "#launch"],
      platforms: ["facebook", "twitter", "linkedin"],
      status: "published",
      createdAt: "2024-08-22T10:00:00Z",
      publishedAt: "2024-08-22T10:05:00Z",
    },
    {
      id: 2,
      title: "Behind the Scenes",
      description: "Take a look at our amazing team working hard!",
      images: ["https://via.placeholder.com/300x200"],
      tags: ["#team", "#work", "#culture"],
      platforms: ["facebook", "linkedin"],
      status: "scheduled",
      createdAt: "2024-08-22T09:00:00Z",
      scheduledFor: "2024-08-23T14:00:00Z",
    },
  ]);

  return { posts, setPosts };
};
