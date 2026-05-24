"use client";

import { useRef, useState } from "react";
import { Image as ImageIcon, Upload } from "lucide-react";

export default function Multimodal() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [question, setQuestion] = useState("");
  const [output, setOutput] = useState("");
  const [usage, setUsage] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setOutput("");
    setError("");
  }

  async function handleAnalyze() {
    if (!image || !question.trim()) return;
    setLoading(true);
    setError("");
    setOutput("");
    setUsage(null);

    try {
      const formData = new FormData();
      formData.append("image", image);
      formData.append("question", question);

      const res = await fetch("/api/multimodal", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error);

      setOutput(data.answer);
      setUsage(data.usage.total_tokens);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h3>
        <ImageIcon
          size={18}
          style={{ verticalAlign: "middle", marginRight: 6 }}
        />
        多模态图片理解
      </h3>

      <div className="form-group">
        <label>上传图片</label>
        <div
          className={`upload-area ${preview ? "has-image" : ""}`}
          onClick={() => fileRef.current?.click()}
        >
          {preview ? (
            <img src={preview} alt="preview" />
          ) : (
            <div style={{ color: "var(--text-muted)" }}>
              <Upload size={32} style={{ marginBottom: 8 }} />
              <p>点击上传图片</p>
              <p style={{ fontSize: "0.75rem", marginTop: 4 }}>
                支持 PNG / JPG / WebP
              </p>
            </div>
          )}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
      </div>

      <div className="form-group">
        <label>提问（关于这张图片你想了解什么？）</label>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="例如：解释这张技术架构图的含义，并把架构转为文字描述"
        />
      </div>

      <button
        className="btn"
        onClick={handleAnalyze}
        disabled={loading || !image || !question.trim()}
      >
        {loading && <span className="spinner" />}
        {loading ? "分析中..." : "开始分析"}
      </button>

      {usage && (
        <div className="usage-badge">
          <span>Token 消耗: {usage.toLocaleString()}</span>
        </div>
      )}

      {error && <div className="error">{error}</div>}

      {output && (
        <div className="output" style={{ marginTop: "1rem" }}>
          {output}
        </div>
      )}
    </div>
  );
}
