import { NewsroomHeader } from "@/components/news/newsroom-header";
import { NewsFeaturedStory } from "@/components/news/news-featured-story";
import { NewsLatestStories } from "@/components/news/news-latest-stories";
import { NewsCategories } from "@/components/news/news-categories";
import { NewsCsrImpact } from "@/components/news/news-csr-impact";
import { NewsVideoStories } from "@/components/news/news-video-stories";
import { NewsEmployeeSpotlight } from "@/components/news/news-employee-spotlight";
import { NewsTimeline } from "@/components/news/news-timeline";
import { NewsNewsletter } from "@/components/news/news-newsletter";
import { usePageTitle } from "@/pages/use-page-title";

export default function NewsPage() {
  usePageTitle("/news");

  return (
    <>
      <NewsroomHeader />
      <NewsFeaturedStory />
      <NewsLatestStories />
      <NewsCategories />
      <NewsCsrImpact />
      <NewsVideoStories />
      <NewsEmployeeSpotlight />
      <NewsTimeline />
      <NewsNewsletter />
    </>
  );
}
