// src/inngest/functions.ts
import { fetchAllNews, formatNewsSummary } from "@/lib/rss_utils";
import { inngest } from "./client";
import { Resend } from "resend";

export const processTask = inngest.createFunction(
  { id: "process-task", triggers: { event: "app/task.created" } },
  async ({ event, step }) => {
    const result = await step.run("handle-task", async () => {
      return { processed: true, id: event.data.id };
    });

    await step.sleep("pause", "1s");

    return { message: `Task ${event.data.id} complete`, result };
  }
);

export const sendDailyNews = inngest.createFunction(
  { 
    id: "send-daily-news",
    // triggers: { event: "app/send.daily.news" } // 时间驱动
    triggers: {cron: "50 3 * * *"}, // 定时任务
  },
  
  async ({ event, step }) => {
    // 1.从多个RSS源获取新闻
    const newsItems = await step.run("fetch-news", async () => {
        console.log("fetching news...");
        const news = await fetchAllNews();
        console.log('News fetched: ', news.length);
        return news;
        // return await fetchAllNews();
    });

    // 2.整理新闻为每日摘要格式
    const newsSummary = await step.run("format-news", async () => {
        console.log("formatting news...");
        const summary = formatNewsSummary(newsItems);
        console.log('News formatted: ', summary);
        return summary;
    });

    // 3.单笔发送（交易类邮件；Broadcast 需自有域名，开发阶段用此方式验证）
    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      throw new Error(
        "Missing RESEND_API_KEY. Add it to .env locally and to your host/Inngest sync environment."
      );
    }
    const resend = new Resend(apiKey);
    const sendResult = await step.run("send-email", async () => {
      const to = process.env.RESEND_DAILY_NEWS_TO;
      if (!to?.trim()) {
        throw new Error(
          "Missing RESEND_DAILY_NEWS_TO: set it to your inbox address for single-send testing."
        );
      }
      const from =
        process.env.RESEND_FROM?.trim() ??
        "Daily Briefs <onboarding@resend.dev>";
      const subject =
        process.env.RESEND_DAILY_NEWS_SUBJECT?.trim() ??
        `每日新闻摘要 · ${new Date().toISOString().slice(0, 10)}`;

      const result = await resend.emails.send({
        from,
        to: to.trim(),
        subject,
        html: newsSummary.html,
        text: newsSummary.summary,
      });

      if (result.error) {
        console.error(
          "Resend emails.send failed:",
          JSON.stringify(
            {
              error: result.error,
              headers: result.headers,
            },
            null,
            2
          )
        );
      }
      return result;
    });

    const sendError = sendResult.error;
    if (sendError) {
      if (
        sendError.statusCode === 500 &&
        sendError.message === "Something went wrong"
      ) {
        console.error(
          "Resend returned generic 500; often transient or payload-related. HTML output is escaped for RSS fields; confirm RESEND_DAILY_NEWS_TO matches sandbox rules."
        );
      }
      console.error("Error sending email:", sendError);
      return { message: sendError.message, code: sendError.name };
    }

    return { message: "Email sent successfully", id: sendResult.data?.id };
  }
);