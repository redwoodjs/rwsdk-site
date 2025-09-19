import { defineApp, ErrorResponse } from "rwsdk/worker";
import { route, render, prefix, layout } from "rwsdk/router";
import { Document } from "@/app/Document";
import { HomePage } from "@/app/pages/Home/HomePage";
import { setCommonHeaders } from "@/app/headers";
import { sessions, setupSessionStore } from "./session/store";
import { Session } from "./session/durableObject";
import { type User, db, setupDb } from "@/db";
import { env } from "cloudflare:workers";
import { BaseLayout } from "./app/layouts/BaseLayout";
import { CONSTANTS } from "./app/lib/constants";
import { Blog, BlogPost } from "./app/pages/Blog";
import { BlogLayout } from "./app/layouts/BlogLayout";
import sitemap from "./sitemap";
export { SessionDurableObject } from "./session/durableObject";

export type AppContext = {
  session: Session | null;
  user: User | null;
};

const isAuthenticated = ({ ctx }: { ctx: AppContext }) => {
  if (!ctx.user) {
    return new Response(null, {
      status: 302,
      headers: { Location: "/user/login" },
    });
  }
};

export default defineApp([
  setCommonHeaders(),
  async ({ ctx, request, headers }) => {
    await setupDb(env);
    setupSessionStore(env);

    try {
      ctx.session = await sessions.load(request);
    } catch (error) {
      if (error instanceof ErrorResponse && error.code === 401) {
        await sessions.remove(request, headers);
        headers.set("Location", "/user/login");

        return new Response(null, {
          status: 302,
          headers,
        });
      }

      throw error;
    }

    if (ctx.session?.userId) {
      ctx.user = await db.user.findUnique({
        where: {
          id: ctx.session.userId,
        },
      });
    }
  },
  render(Document, [
    layout(BaseLayout, [
      route("/", HomePage),

      // blog
      prefix(
        "/blog",
        layout(BlogLayout, [route("/", Blog), route("/:slug", BlogPost)])
      ),

      // redirect to docs
      route("/docs", async () => {
        return new Response(null, {
          status: 301,
          headers: {
            Location: CONSTANTS.DOCS,
          },
        });
      }),

      // redirect to learn
      route("/learn", async () => {
        return new Response(null, {
          status: 301,
          headers: {
            Location: CONSTANTS.LEARN,
          },
        });
      }),

      // redirect to quick start
      route("/docs/getting-started/quick-start/", async () => {
        return new Response(null, {
          status: 301,
          headers: {
            Location: "https://docs.rwsdk.com/getting-started/quick-start/",
          },
        });
      }),

      // sitemap
      route("/sitemap.xml", async () => {
        // this should become an addon, and it should take other sitemaps as inputs and merge them together
        return new Response(sitemap, {
          status: 200,
          headers: {
            "Content-Type": "application/xml",
          },
        });
      }),

      // robots.txt
      route("/robots.txt", async () => {
        // This should also become an addon
        const robotsTxt = `User-agent: *
        Allow: /
        Disallow: /start
        Sitemap: https://rwsdk.com/sitemap.xml`;

        return new Response(robotsTxt, {
          status: 200,
          headers: {
            "Content-Type": "text/plain",
          },
        });
      }),

      // catch all
      // TODO: Style this page, need to be able to return a status code of 404
      // route("*", async () => {
      //   return notFound();
      // }),
    ]),
  ]),
]);
