import type { Metadata } from "next";

export const SITE_ORIGIN = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
).origin;

export function siteUrl(path = "/") {
  return new URL(path, SITE_ORIGIN).toString();
}

export function createPageMetadata({
  title,
  description,
  path,
  canonicalPath,
  index = true,
}: {
  title: string;
  description: string;
  path: string;
  canonicalPath?: string | false;
  index?: boolean;
}): Metadata {
  const canonical =
    canonicalPath === false ? undefined : canonicalPath ?? path;

  return {
    title,
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    robots: { index, follow: true },
    openGraph: {
      type: "website",
      title,
      description,
      url: path,
      images: ["/images/social-media-banner.png"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/social-media-banner.png"],
    },
  };
}
