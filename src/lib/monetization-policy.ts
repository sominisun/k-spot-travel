const CONTENT_ROUTES = [
  /^\/guide\/[^/]+$/,
  /^\/shows\/[^/]+$/,
  /^\/food(?:\/[^/]+)?$/,
  /^\/beauty$/,
];

const LOCALE_PREFIX = /^\/(?:en|ko|ja|zh|es)(?=\/|$)/;

export function contentPath(pathname: string) {
  const stripped = pathname.replace(LOCALE_PREFIX, "") || "/";
  return CONTENT_ROUTES.some((pattern) => pattern.test(stripped));
}
