import { useState } from "react";
import RSSHeader from "../RSS/RSSHeader";
import RSSLeftSidebar from "../RSS/RSSLeftSidebar";
import RSSContentArea from "../RSS/RSSContentArea";
import type { AddedFeed, FeedFilter, ReaderSection } from "../RSS/types";

const RSS = () => {
  const [search, setSearch] = useState("");
  const [section, setSection] = useState<ReaderSection>("Feed");
  const [selection, setSelection] = useState<FeedFilter>({ kind: "all" });
  const [savedArticles, setSavedArticles] = useState(() => new Set<number>());
  const [customFeeds, setCustomFeeds] = useState<AddedFeed[]>([]);

  const addFeed = (feed: AddedFeed) => {
    const alreadyAdded = customFeeds.some(
      (existingFeed) =>
        existingFeed.feedUrl.toLowerCase() === feed.feedUrl.toLowerCase() ||
        existingFeed.title.toLowerCase() === feed.title.toLowerCase(),
    );
    if (alreadyAdded) return false;

    setCustomFeeds((current) => [...current, feed]);
    setSelection({ kind: "feed", value: feed.title });
    setSection("Feed");
    return true;
  };

  const toggleSavedArticle = (articleIndex: number) => {
    setSavedArticles((current) => {
      const next = new Set(current);
      if (next.has(articleIndex)) next.delete(articleIndex);
      else next.add(articleIndex);
      return next;
    });
  };

  return (
    <main className="flex min-h-screen flex-col bg-(--color-bg-primary)">
      <RSSHeader
        activeSection={section}
        onSectionChange={setSection}
        onSearchChange={setSearch}
        onAddFeed={addFeed}
      />
      <div className="flex min-h-0 flex-1">
        <RSSLeftSidebar
          selection={selection}
          savedCount={savedArticles.size}
          customFeeds={customFeeds}
          onSelect={setSelection}
        />
        <RSSContentArea
          search={search}
          selection={selection}
          section={section}
          savedArticles={savedArticles}
          onToggleSaved={toggleSavedArticle}
        />
      </div>
    </main>
  );
};

export default RSS;
