import { MediaGallery, type MediaGalleryItem } from "@/components/MediaGallery";
import { PageHero } from "@/components/PageHero";
import { ALL_CRECO_GRAPHICS, TOPIC_GRAPHICS } from "@/lib/content/graphics";
import { EN_TOPIC_COPY, SW_TOPIC_COPY } from "@/lib/content/topics";
import { getServerTranslations } from "@/lib/i18n/server";

export const metadata = {
  title: "Media",
};

export default async function MediaGalleryPage() {
  const { locale, t } = await getServerTranslations();
  const topicCopy = locale === "sw" ? SW_TOPIC_COPY : EN_TOPIC_COPY;
  const topicEntries = Object.entries(TOPIC_GRAPHICS);

  // Each graphic links to the first topic page that shows it.
  const items: MediaGalleryItem[] = ALL_CRECO_GRAPHICS.map((graphic) => {
    const slug = topicEntries.find(([, graphics]) => graphics.includes(graphic))?.[0];
    const title = slug ? topicCopy[slug]?.title : undefined;
    return {
      src: graphic.src,
      title: graphic.title,
      alt: graphic.alt,
      topic: slug && title ? { href: `/knowledge/topics/${slug}`, title } : undefined,
    };
  });

  return (
    <>
      <PageHero
        eyebrow={t.knowledgeHub.eyebrow}
        title={t.knowledgeHub.filters.media}
        lead={t.knowledgeHub.lead}
      />
      <section className="creco-section">
        <div className="creco-container">
          <MediaGallery items={items} />
        </div>
      </section>
    </>
  );
}
