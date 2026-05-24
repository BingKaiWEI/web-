import { NextRequest, NextResponse } from "next/server";
import { generateCode } from "@/lib/minimax";

export async function POST(req: NextRequest) {
  try {
    const { prompt, language } = await req.json();

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json({ error: "请输入需求描述" }, { status: 400 });
    }

    const { code, usage } = await generateCode(prompt, language);

    return NextResponse.json({ code, usage });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message ?? "请求失败" },
      { status: 500 }
    );
  }
}
