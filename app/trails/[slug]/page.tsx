import { getTrail, trails } from "@/lib/trails";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import type { Metadata } from "next";

// Task 3b: load components/MapBox.tsx with next/dynamic (ssr: false, loading shows "Loading map...").
const MapBox = dynamic(() => import("@/components/MapBox"), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

// Task 1a: export generateStaticParams that returns one { slug } for every trail.
export function generateStaticParams() {
  return trails.map((trail) => ({
    slug: trail.slug,
  }));
}

// Task 4a: export generateMetadata that returns a title and an openGraph block, both using the trail name.
export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const trail = getTrail(params.slug);
  if (!trail) {
    return { title: "Trail Not Found" };
  }

  return {
    title: trail.name,
    openGraph: {
      title: trail.name,
    },
  };
}

export default function TrailPage({ params }: { params: { slug: string } }) {
  const trail = getTrail(params.slug);

  // Task 1b: if getTrail(params.slug) finds nothing, call notFound().
  if (!trail) {
    notFound();
  }

  return (
    <div>
      <h1>{trail.name}</h1>
      <p className="meta">
        {trail.region} · {trail.difficulty} · {trail.lengthKm} km
      </p>
      <p>{trail.summary}</p>
      <MapBox region={trail.region} />
    </div>
  );
}