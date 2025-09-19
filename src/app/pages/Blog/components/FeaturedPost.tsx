import { Avatar } from "@/app/components/Avatar";
import { authors } from "@/blog/authors";
import { Post } from "content-collections";

const FeaturedPost = ({ post }: { post: Post }) => {
  return (
    <div className="border-1 border-primary md:grid md:grid-cols-[2fr_1.25fr]">
      <div className="p-9">
        <h4 className="text-lg font-bold text-active mb-4">
          {post.date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </h4>
        <a href={`/blog/${post._meta.path.replace(/\.md$/, "")}`}>
          <h2 className="font-display text-5xl leading-[1.1] mb-7 text-active">
            {post.title}
          </h2>
        </a>
        <p className="mb-8">{post.description}</p>
        <div className="flex items-center justify-between gap-4">
          <div>
            <Avatar
              alt={authors[post.author.id].name}
              size={72}
              src={authors[post.author.id].avatar}
            />
          </div>
          {/* TODO: Make author dynamic */}
          <div className="flex-1 text-active">
            <strong>{authors[post.author.id].name}</strong>
            <br />
            {authors[post.author.id].role}
          </div>
          <a
            href={`/blog/${post._meta.path.replace(/\.md$/, "")}`}
            className="border-1 border-primary rounded-full font-tertiary text-primary py-2 px-6 hover:bg-primary hover:text-white"
          >
            Read
          </a>
        </div>
      </div>
      <a href={`/blog/${post._meta.path.replace(/\.md$/, "")}`}>
        <img
          src="/images/placeholder__blog.png"
          alt="Featured Post"
          className="w-full h-full object-cover bg-center min-h-0"
        />
      </a>
    </div>
  );
};

export { FeaturedPost };
