import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CommunityBoard from "@/components/CommunityBoard";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Community Messages — Feedback & Tool Suggestions",
  description:
    "Share feedback, report broken Instagram or Pinterest download links, or suggest features for Insta Downloader.",
  path: "/community",
});

export default function CommunityPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-neutral-50 dark:bg-black text-neutral-900 dark:text-neutral-50">
      <Header />
      <main className="flex-1 w-full">
        <CommunityBoard
          site="downloader.codelove.in"
          siteName="Insta Downloader"
          subtitle="Report broken Reels/Pinterest links, suggest download formats or speed improvements, and share feedback. Replies from Gowtham appear right here."
          topics={["Instagram Reels", "Multi-URL", "Pinterest Video", "Pinterest Image", "Bug Report"]}
          placeholder="Having trouble with a link or want a new downloader feature? Tell us here…"
          theme="auto"
          accent="#e1306c"
          accentInk="#ffffff"
        />
      </main>
      <Footer />
    </div>
  );
}
