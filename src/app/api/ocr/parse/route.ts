import { NextRequest, NextResponse } from "next/server";
import { resolveIdentity, withIdentityHeaders } from "@/lib/identity";
import { ocrPageImageWithGemini } from "@/lib/vertexGemini";
import { customerMessage } from "@/lib/customerErrors";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const ALLOWED_MIME = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "application/pdf",
]);

export async function POST(request: NextRequest) {
  try {
    const { identity, setCookie } = await resolveIdentity(request);
    const contentType = request.headers.get("content-type") || "";

    let base64Data = "";
    let mimeType = "image/png";
    let jobId: string | undefined;

    if (contentType.includes("application/json")) {
      const body = (await request.json()) as {
        imageBase64?: string;
        mimeType?: string;
        jobId?: string;
      };
      base64Data = typeof body.imageBase64 === "string" ? body.imageBase64 : "";
      if (typeof body.mimeType === "string" && ALLOWED_MIME.has(body.mimeType)) {
        mimeType = body.mimeType === "image/jpg" ? "image/jpeg" : body.mimeType;
      }
      if (typeof body.jobId === "string" && body.jobId) jobId = body.jobId;
    } else {
      const formData = await request.formData();
      const uploaded = (formData.get("file") || formData.get("image")) as File | null;
      const rawJobId = formData.get("jobId");
      if (typeof rawJobId === "string" && rawJobId) jobId = rawJobId;

      if (!uploaded) {
        return withIdentityHeaders(
          NextResponse.json(
            { success: false, error: customerMessage("pdf_unreadable") },
            { status: 400 }
          ),
          setCookie
        );
      }

      const detectedType = uploaded.type || "image/png";
      mimeType = detectedType === "image/jpg" ? "image/jpeg" : detectedType;
      if (!ALLOWED_MIME.has(mimeType)) {
        return withIdentityHeaders(
          NextResponse.json(
            { success: false, error: "Unsupported file type for OCR." },
            { status: 400 }
          ),
          setCookie
        );
      }

      const buf = Buffer.from(await uploaded.arrayBuffer());
      if (buf.byteLength > 15 * 1024 * 1024) {
        return withIdentityHeaders(
          NextResponse.json(
            { success: false, error: "File too large for OCR (max 15 MB)." },
            { status: 413 }
          ),
          setCookie
        );
      }
      base64Data = buf.toString("base64");
    }

    if (!base64Data) {
      return withIdentityHeaders(
        NextResponse.json(
          { success: false, error: customerMessage("pdf_unreadable") },
          { status: 400 }
        ),
        setCookie
      );
    }

    const result = await ocrPageImageWithGemini(base64Data, mimeType, {
      jobId,
      ownerType: identity.ownerType,
      ownerId: identity.ownerId,
    });

    if (!result.text.trim()) {
      return withIdentityHeaders(
        NextResponse.json(
          { success: false, error: customerMessage("pdf_unreadable") },
          { status: 422 }
        ),
        setCookie
      );
    }

    return withIdentityHeaders(
      NextResponse.json({
        success: true,
        text: result.text,
        usage: {
          input_tokens: result.usage.input_tokens,
          output_tokens: result.usage.output_tokens,
          total_tokens: result.usage.total_tokens,
        },
      }),
      setCookie
    );
  } catch (err) {
    console.error("[api/ocr/parse] Gemini Vision OCR failed:", err);
    return NextResponse.json(
      { success: false, error: customerMessage("server_busy") },
      { status: 502 }
    );
  }
}
