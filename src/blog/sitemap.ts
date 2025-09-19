import { allPosts } from "content-collections";

export async function generateBlogSitemap() {
  const posts = await Promise.all(
    allPosts.map(async (post) => {
      return { slug: post._meta.path, date: post.date };
    })
  );

  const blogUrls = posts.map(({ slug, date }) => {
    return `  <url>\n    <loc>https://rwsdk.com/blog/${slug}</loc>\n    <lastmod>${date}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`;
  });

  return blogUrls;
}
