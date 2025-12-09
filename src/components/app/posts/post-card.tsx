import type { Post, PostStatus } from "../../../hooks/posts/use-posts-store";
import {
  BellAlertIcon,
  CheckIcon,
  ClockIcon,
  PencilSquareIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

// -------------------- Types --------------------
type HeroIconType = React.ForwardRefExoticComponent<
  React.PropsWithoutRef<React.SVGProps<SVGSVGElement>> & {
    title?: string;
    titleId?: string;
  } & React.RefAttributes<SVGSVGElement>
>;

export interface Platform {
  id: string;
  name: string;
  color: string;
}

const StatusBadge = ({ status }: { status: PostStatus }) => {
  const statusConfig: Record<
    PostStatus,
    { color: string; icon: HeroIconType }
  > = {
    published: { color: "bg-green-100 text-green-800", icon: CheckIcon },
    scheduled: { color: "bg-yellow-100 text-yellow-800", icon: ClockIcon },
    failed: { color: "bg-red-100 text-red-800", icon: BellAlertIcon },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}
    >
      <Icon className="w-3 h-3 mr-1" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

export const PostCard = ({
  post,
  platforms,
}: {
  post: Post;
  platforms: Platform[];
}) => {
  return (
    <div className="p-6 border-b border-border-200  rounded-lg bg-background">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-lg font-semibold text-slate-900">
              {post.title}
            </h3>
            <StatusBadge status={post.status} />
          </div>

          <p className="text-gray-600 mb-3">{post.description}</p>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            {post.platforms.map((platformId) => {
              const platform = platforms.find((p) => p.id === platformId);
              return (
                platform && (
                  <span
                    key={platformId}
                    className={`px-2 py-1 text-xs font-semibold rounded text-white ${platform.color}`}
                  >
                    {platform.name}
                  </span>
                )
              );
            })}

            {post.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
              >
                {tag}
              </span>
            ))}
          </div>

          {post.images.length > 0 && (
            <div className="flex space-x-2 mb-3">
              {post.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Post media ${idx + 1}`}
                  className="w-20 h-20 object-cover rounded-lg"
                />
              ))}
            </div>
          )}

          <div className="text-sm text-gray-500">
            Created: {new Date(post.createdAt).toLocaleString()}
            {post.publishedAt && (
              <span className="ml-4">
                Published: {new Date(post.publishedAt).toLocaleString()}
              </span>
            )}
            {post.scheduledFor && (
              <span className="ml-4">
                Scheduled for: {new Date(post.scheduledFor).toLocaleString()}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => alert("Edit post")}
            className="p-1 text-gray-400 hover:text-gray-600 hover:bg-slate-100 rounded-full cursor-pointer aria-keyboard-focus focus-visible:ring-offset-0 focus-visible:bg-slate-100 focus-visible:text-slate-600 focus-visible:ring-1 focus:ring-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-300 dark:focus-visible:bg-surface dark:focus-visible:text-slate-300 dark:focus-visible:ring-offset-surface"
          >
            <PencilSquareIcon className="w-5 h-5" />
          </button>
          <button
            onClick={() => alert("Delete post")}
            className="p-1 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-full cursor-pointer aria-keyboard-focus focus-visible:bg-red-50 dark:focus-visible:bg-red-900/20 focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-red-500 dark:focus-visible:ring-offset-surface"
          >
            <TrashIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
