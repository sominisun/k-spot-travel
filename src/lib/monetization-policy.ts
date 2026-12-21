// Manual placements only. Keep AdSense Auto ads disabled in the account.
const AD_SECTIONS = new Set(["shows", "spots", "guide", "routes", "food"]);
/** Home and editorial pages may request ads; legal, checkout, account and tool pages never do. */
export function adEligiblePath(pathname: string) {
  const match = /^\/(en|ko|ja|zh|zh-hant|es)(?:\/([a-z-]+)(?:\/[a-z0-9-]+)?)?\/?$/.exec(pathname);
  return Boolean(match && (match[2] === undefined || AD_SECTIONS.has(match[2])));
}
