
import type { Metadata } from "next";
import Link from "next/link";
import { SubscribeForm } from "./subscribe/subscribe-form";

export const metadata: Metadata = {
  title: "订阅每日推送",
  description: "订阅每日信息推送，在邮箱中收到精选内容。",
};

export default function SubscribePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-foreground"
          >
            Daily News
          </Link>
          <nav className="flex items-center gap-6 text-sm text-foreground/70">
            <Link href="/" className="transition-colors hover:text-foreground">
              首页
            </Link>
            <span className="font-medium text-foreground">订阅</span>
          </nav>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 sm:px-6">
        <div className="mx-auto w-full max-w-lg text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-foreground/50">
            每日推送
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            订阅每日信息推送
          </h1>
          <p className="mt-4 text-base leading-relaxed text-foreground/65 sm:text-lg">
            在每个工作日早晨，将精选摘要发送到你的邮箱。随时可取消订阅。
          </p>
          <div className="mt-10 flex justify-center">
            <SubscribeForm />
          </div>
        </div>
      </main>

      <footer className="border-t border-neutral-200 py-8 dark:border-neutral-800">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 text-sm text-foreground/55 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} Daily News. 保留所有权利。</p>
          <div className="flex gap-6">
            <span className="cursor-default">隐私政策</span>
            <span className="cursor-default">服务条款</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
