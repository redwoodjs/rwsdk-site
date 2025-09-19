import { allPosts } from "content-collections";
import { BlogPost } from "./components/BlogPost";
import { FeaturedPost } from "./components/FeaturedPost";
import { NewsletterForm } from "./components/NewsletterForm";

export function Blog() {
  // get the first post from `allPosts`
  const featuredPost = allPosts[0];
  const remainingPosts = allPosts.slice(1);

  return (
    <>
      <div className="pl-10 pt-[60px] border-b-1 border-primary lg:bg-[url('/images/bg-blog-hero.png')] bg-no-repeat lg:bg-[right_top] mb-2">
        <img
          src="/images/logo--light.svg"
          alt="RedwoodSDK"
          className="w-[202px] mb-3"
        />

        <h1 className="text-7xl mb-8">Blog</h1>
        <h2 className="font-display text-5xl leading-[1.1] text-active mb-[60px] max-w-[650px]">
          Latest articles and tutorials about RedwoodSDK, the React framework
          for Cloudflare.
        </h2>

        <NewsletterForm />
      </div>
      <div className="mx-2 mb-2">
        <FeaturedPost post={featuredPost} />
      </div>
      <div className="grid grid-cols-[1] md:grid-cols-2 mx-2 gap-2 mb-2">
        {remainingPosts.map((post) => (
          <BlogPost key={post._meta.path} post={post} />
        ))}
      </div>
    </>
  );
}
