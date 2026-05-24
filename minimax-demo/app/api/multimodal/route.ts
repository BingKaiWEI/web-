import { NextRequest, NextResponse } from "next/server";
import { analyzeImageBase64 } from "@/lib/minimax";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const image = formData.get("image") as File | null;
    const question = formData.get("question") as string | null;

    if (!image) {
      return NextResponse.json({ error: "请上传图片" }, { status: 400 });
    }
    if (!question) {
      return NextResponse.json({ error: "请输入问题" }, { status: 400 });
    }

    const buffer = Buffer.from(await image.arrayBuffer());
    const base64 = buffer.toString("base64");

    const { answer, usage } = await analyzeImageBase64(
      base64,
      image.type || "image/png",
      question
    );

    return NextResponse.json({ answer, usage });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message ?? "请求失败" },
      { status: 500 }
    );
  }
}
