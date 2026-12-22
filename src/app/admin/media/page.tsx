import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import AdminMediaLibrary from "@/components/admin/AdminMediaLibrary";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const media = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
  });

  const items = media.map((item) => ({
    id: item.id,
    originalName: item.originalName,
    optimizedUrl: item.optimizedUrl,
    format: item.format,
    type: item.type,
    sizeBytes: item.sizeBytes,
    altText: item.altText,
    createdAtLabel: formatDate(item.createdAt),
  }));

  return (
    <div>
      <h1
        style={{
          fontSize: "1.75rem",
          fontWeight: 800,
          fontFamily: "var(--font-heading)",
          marginBottom: "0.5rem",
        }}
      >
        Media Library
      </h1>
      <p
        style={{
          fontSize: "0.9rem",
          color: "var(--color-text-muted)",
          marginBottom: "2rem",
        }}
      >
        All uploaded media is automatically optimized via Sharp / Cloudinary. Upload or remove assets directly below.
      </p>

      <AdminMediaLibrary items={items} />
    </div>
  );
}
