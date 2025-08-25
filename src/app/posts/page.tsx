import { PlusIcon } from "@heroicons/react/24/outline";
import { usePostsStore } from "../../hooks/posts/use-posts-store";
import { PostCard, type Platform } from "../../components/app/posts/post-card";

const PostPage = () => {
  const { posts } = usePostsStore();

  const platforms: Platform[] = [
    { id: "facebook", name: "Facebook", color: "bg-blue-600" },
    { id: "twitter", name: "Twitter", color: "bg-sky-500" },
    { id: "linkedin", name: "LinkedIn", color: "bg-blue-700" },
  ];

  return (
    <div className="space-y-4  px-2 sm:px-4 lg:p-6 pt-3 sm:pt-4 lg:pt-6">
      <div className="flex items-center justify-between ml-1">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-yellow-300">
          All Posts
        </h2>
        <button
          type="button"
          className="px-4 pl-2.5 flex items-center justify-center py-2 text-sm cursor-pointer font-medium text-white bg-indigo-500 rounded-md hover:bg-indigo-600 focus-visible:outline-none focus:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500"
        >
          <PlusIcon className="w-4 h-4 mr-1" strokeWidth={3} /> Create Post
        </button>
      </div>
      <div className="space-y-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} platforms={platforms} />
        ))}
      </div>
    </div>
  );
};

export default PostPage;
