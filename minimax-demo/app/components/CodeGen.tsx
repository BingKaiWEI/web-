"use client";

import { useState } from "react";
import { Code2 } from "lucide-react";

const LANGUAGES = [
  "自动检测",
  "Python",
  "JavaScript",
  "TypeScript",
  "Go",
  "Rust",
  "Java",
  "C++",
  "SQL",
  "HTML/CSS",
  "Shell",
];

export default function CodeGen() {
  const [language, setLanguage] = useState("自动检测");
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState("");
  const [usage, setUsage] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    if (!prompt.trim()) return;
    setLoading(true);
    setError("");
    setOutput("");
    setUsage(null);

    try {
      const res = await fetch("/api/code-gen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          language: language === "自动检测" ? undefined : language,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error);

      setOutput(data.code);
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
        <Code2 size={18} style={{ verticalAlign: "middle", marginRight: 6 }} />
        代码生成
      </h3>

      <div className="form-group">
        <label>编程语言</label>
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          {LANGUAGES.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>需求描述（越详细效果越好）</label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="例如：写一个 Python 函数，接收一个 URL 列表，并发下载所有文件，支持断点续传，返回成功/失败统计"
        />
      </div>

      <button
        className="btn"
        onClick={handleGenerate}
        disabled={loading || !prompt.trim()}
      >
        {loading && <span className="spinner" />}
        {loading ? "生成中..." : "生成代码"}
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
