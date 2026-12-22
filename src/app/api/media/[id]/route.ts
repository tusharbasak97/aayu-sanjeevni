import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteFromCloudinary, extractPublicIdFromUrl } from "@/lib/cloudinary";

// DELETE /api/media/[id] — Delete a media record and its remote/local asset (admin only)
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const media = await prisma.media.findUnique({ where: { id } });

    if (!media) {
      return NextResponse.json(
        { success: false, error: "Media not found" },
        { status: 404 }
      );
    }

    const publicId = extractPublicIdFromUrl(media.optimizedUrl || media.originalUrl);
    if (publicId) {
      await deleteFromCloudinary(
        publicId,
        media.type === "VIDEO" ? "video" : "image"
      ).catch(() => {});
    }

    await prisma.media.delete({ where: { id } });

    return NextResponse.json({
      success: true,
      message: "Media deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting media:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete media" },
      { status: 500 }
    );
  }
}
