/**
 * * Usage:
 * import { namedLink, routes } from './lib/sharedLinks';
 *
 * * Instead of: link("/newsletter/dashboard")
 * namedLink('dashboard')
 *
 * * Instead of: link("/newsletter/:id", { id: "123" })
 * namedLink('detail', { id: "123" })
 *
 * * Instead of: link("/newsletter/subscribers/:id", { id: "456" })
 * namedLink('subscriberDetail', { id: "456" })
 */

import { defineLinks } from "rwsdk/router";

const HOME_ROUTE = { home: "/" };

export const routes = {
  ...HOME_ROUTE,
  blog: "/blog",
  post: "/blog/:postId",
  ethos: "/ethos",
  changelog: "/changelog",
};

// Create the typed link function with all your routes
const linkGenerator = defineLinks([...Object.values(routes)]);

// Create a named link function that maps names to routes
export function namedLink(name: keyof typeof routes, params?: any): string {
  const route = routes[name];
  return linkGenerator(route as any, params);
}

// Export both the original link function and route mappings for flexibility
export const link = linkGenerator;

// Type helper to get all available route names
export type RouteNames = keyof typeof routes;
