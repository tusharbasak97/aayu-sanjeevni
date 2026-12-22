"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import MediaUploader from "@/components/admin/MediaUploader";

export interface AdminMediaItem {
  id: string;
  originalName: string;
  optimizedUrl: string;
  format: string;
  type: "IMAGE" | "VIDEO";
  sizeBytes: number | null;
  altText: string | null;
  createdAtLabel: string;
}

export default function AdminMediaLibrary({ items }: { items: AdminMediaItem[] }) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/media/${id}`, { method: "DELETE" });
      if (res.ok) {
        router.refresh();
      }
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <MediaUploader
          label="Upload New Image or Video"
          onUpload={() => router.refresh()}
        />
      </div>

      {items.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "1rem",
          }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="card-hover"
              style={{
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  paddingTop: "75%",
                  background: "var(--color-bg)",
                }}
              >
                {item.type === "IMAGE" ? (
                  <Image
                    src={item.optimizedUrl}
                    alt={item.altText || item.originalName}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="200px"
                  />
                ) : (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background:
                        "linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(30, 58, 95, 0.1))",
                      color: "var(--color-text-muted)",
                      fontSize: "0.85rem",
                      fontWeight: 500,
                    }}
                  >
                    Video
                  </div>
                )}
                <span
                  style={{
                    position: "absolute",
                    top: "0.4rem",
                    right: "0.4rem",
                    padding: "0.15rem 0.5rem",
                    borderRadius: "var(--radius-full)",
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    background: "rgba(0,0,0,0.6)",
                    color: "white",
                    textTransform: "uppercase",
                  }}
                >
                  {item.format}
                </span>
              </div>

              <div
                style={{
                  padding: "0.75rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.5rem",
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 500,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {item.originalName}
                  </p>
                  <p
                    style={{
                      fontSize: "0.7rem",
                      color: "var(--color-text-light)",
                    }}
                  >
                    {item.sizeBytes ? `${(item.sizeBytes / 1024).toFixed(1)} KB` : ""} ·{" "}
                    {item.createdAtLabel}
                  </p>
                </div>

                <button
                  onClick={() => handleDelete(item.id)}
                  disabled={deletingId === item.id}
                  aria-label={`Delete ${item.originalName}`}
                  style={{
                    padding: "0.35rem",
                    borderRadius: "var(--radius-sm)",
                    background: "rgba(239, 68, 68, 0.08)",
                    border: "none",
                    color: "#ef4444",
                    cursor: deletingId === item.id ? "not-allowed" : "pointer",
                    flexShrink: 0,
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            padding: "4rem 2rem",
            background: "var(--color-surface)",
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--color-border-light)",
          }}
        >
          <p
            style={{
              fontSize: "1rem",
              color: "var(--color-text-muted)",
              marginBottom: "0.5rem",
            }}
          >
            No media uploaded yet.
          </p>
          <p style={{ fontSize: "0.85rem", color: "var(--color-text-light)" }}>
            Use the uploader above or attach images through the Blog and Event editors.
          </p>
        </div>
      )}
    </div>
  );
}
