import type { MetadataRoute } from "next";
import { TourStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

const publicPages = [
  "/",
  "/tour-packages",
  "/destinations",
  "/attractions",
  "/activities",
  "/about",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const tours = await prisma.tour.findMany({
    where: { status: TourStatus.PUBLISHED },
    select: { slug: true, updatedAt: true },
  });

  return [
    ...publicPages.map((path) => ({
      url: siteUrl(path),
    })),
    ...tours.map((tour) => ({
      url: siteUrl(`/tour-packages/${tour.slug}`),
      lastModified: tour.updatedAt,
    })),
  ];
}
