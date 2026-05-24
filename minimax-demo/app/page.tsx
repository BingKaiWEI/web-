"use client";

import { useState } from "react";
import { Code2, Image as ImageIcon } from "lucide-react";
import CodeGen from "./components/CodeGen";
import Multimodal from "./components/Multimodal";

export default function Home() {
  const [tab, setTab] = useState<"code" | "multimodal">("code");

  return (
    <div className="container">
      <header>
        <h1>MiniMax API Demo</h1>
        <p>代码生成 & 多模态图片理解 — 基于 MiniMax ABAB 大模型</p>
      </header>

      <div className="tabs">
        <button
          className={`tab ${tab === "code" ? "active" : ""}`}
          onClick={() => setTab("code")}
        >
          <Code2 size={16} />
          代码生成
        </button>
        <button
          className={`tab ${tab === "multimodal" ? "active" : ""}`}
          onClick={() => setTab("multimodal")}
        >
          <ImageIcon size={16} />
          多模态理解
        </button>
      </div>

      {tab === "code" && <CodeGen />}
      {tab === "multimodal" && <Multimodal />}

      <div className="info-grid">
        <div className="info-item">
          <div className="value">MiniMax API</div>
          <div className="label">底层模型</div>
        </div>
        <div className="info-item">
          <div className="value">ABAB 6.5</div>
          <div className="label">调用模型</div>
        </div>
        <div className="info-item">
          <div className="value">2</div>
          <div className="label">功能模块</div>
        </div>
        <div className="info-item">
          <div className="value">60亿+</div>
          <div className="label">近30天 Token 用量</div>
        </div>
      </div>
    </div>
  );
}
