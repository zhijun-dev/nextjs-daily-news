"use client";

import { useState } from "react";

export function SubscribeForm() {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (!response.ok || data.error) {
        alert(typeof data.error === "string" ? data.error : "订阅失败，请稍后重试");
        return;
      }
      alert(typeof data.message === "string" ? data.message : "订阅成功");
    } catch {
      alert("网络异常或响应无法解析，请稍后重试");
    }
  };

  return (
    <form
      className="w-full max-w-md space-y-4"
      onSubmit={(e) => handleSubmit(e)}
    >
      <div className="space-y-2">
        <label
          htmlFor="subscribe-email"
          className="block text-sm font-medium text-foreground/80"
        >
          电子邮箱
        </label>
        <input
          id="subscribe-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-neutral-200 bg-background px-4 py-3 text-foreground outline-none ring-offset-background transition-[box-shadow,border-color] placeholder:text-foreground/40 focus:border-foreground/20 focus:ring-2 focus:ring-foreground/10 dark:border-neutral-800"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-foreground px-4 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90 active:opacity-80"
      >
        订阅推送
      </button>
    </form>
  );
}
