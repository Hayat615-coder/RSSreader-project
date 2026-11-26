import { useState } from "react";
import { Bookmark, Check, Grid2X2, List, RefreshCw, Rows3 } from "lucide-react";
import type { FeedFilter, ReaderSection } from "./types";

type RSSContentAreaProps = {
  search: string;
  selection: FeedFilter;
  section: ReaderSection;
  savedArticles: Set<number>;
  onToggleSaved: (articleIndex: number) => void;
};

const articles = [
  {
    source: "Smashing Magazine",
    feedTitle: "Smashing Magazine",
    age: "2h ago",
    title: "Designing Color-Safe Interfaces Without Losing Meaning",
    description:
      "Color can make interfaces clearer, but it should never carry meaning alone. Explore practical ways to build accessible systems with contrast, shape, and thoughtful labels.",
    tag: "Design",
    tagStyle: "bg-pink-100 text-pink-700",
    color: "#dc3d32",
  },
  {
    source: "Cloudflare Blog",
    feedTitle: "Cloudflare Blog",
    age: "3h ago",
    title: "How Edge Caching Can Make Your Application Feel Faster",
    description:
      "A look at the caching strategies that help teams reduce response times and serve content reliably to users around the world.",
    tag: "Backend & DevOps",
    tagStyle: "bg-amber-100 text-amber-800",
    color: "#f48120",
  },
  {
    source: "Simon Willison",
    feedTitle: "Simon Willison's Weblog",
    age: "4h ago",
    title: "Building Useful AI Features: Lessons from the Real World",
    description:
      "After months of experiments, a practical look at the product decisions, evaluation habits, and data workflows that make AI features genuinely useful.",
    tag: "AI & ML",
    tagStyle: "bg-violet-100 text-violet-700",
    color: "#171717",
  },
  {
    source: "Josh Comeau",
    feedTitle: "Josh W. Comeau",
    age: "5h ago",
    title: "A Fresh Mental Model for CSS Container Queries",
    description:
      "Container queries have changed how reusable components can respond to their surroundings. Here's a clear way to reason about the feature and where it shines.",
    tag: "Frontend",
    tagStyle: "bg-blue-100 text-blue-700",
    color: "#4f46e5",
  },
  {
    source: "Figma Blog",
    feedTitle: "Figma Blog",
    age: "6h ago",
    title: "When Design Tokens Become Part of Your Product Logic",
    description:
      "Modern design variables can do more than keep colors consistent. See how teams use conditional values and shared foundations to build flexible systems.",
    tag: "Design",
    tagStyle: "bg-pink-100 text-pink-700",
    color: "#171717",
  },
];

type ViewMode = "list" | "grid" | "compact";

const RSSContentArea = ({
  search,
  selection,
  section,
  savedArticles,
  onToggleSaved,
}: RSSContentAreaProps) => {
  const [unreadArticles, setUnreadArticles] = useState(
    () => new Set(articles.map((_, index) => index)),
  );
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [showNewestFirst, setShowNewestFirst] = useState(true);
  const [lastRefreshed, setLastRefreshed] = useState<Date | null>(null);
  const normalizedSearch = search.trim().toLowerCase();

  const filteredArticles = articles
    .map((article, index) => ({ article, index }))
    .filter(({ article, index }) => {
      if (selection.kind === "saved" && !savedArticles.has(index)) return false;
      if (selection.kind === "category" && article.tag !== selection.value)
        return false;
      if (selection.kind === "feed" && article.feedTitle !== selection.value)
        return false;
      if (section === "Digest" && index > 2) return false;
      return `${article.title} ${article.source} ${article.description} ${article.tag}`
        .toLowerCase()
        .includes(normalizedSearch);
    });

  if (!showNewestFirst) filteredArticles.reverse();

  const unreadCount = filteredArticles.filter(({ index }) =>
    unreadArticles.has(index),
  ).length;
  const title =
    section !== "Feed"
      ? section
      : selection.kind === "saved"
        ? "Saved"
        : selection.kind === "category" || selection.kind === "feed"
          ? selection.value
          : "All Items";

  const toggleUnread = (articleIndex: number) => {
    setUnreadArticles((current) => {
      const next = new Set(current);
      if (next.has(articleIndex)) next.delete(articleIndex);
      else next.add(articleIndex);
      return next;
    });
  };

  const markAllRead = () => setUnreadArticles(new Set());

  return (
    <section className="flex min-w-0 flex-1 flex-col bg-white">
      <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 border-b border-(--color-border) px-5 py-2">
        <div className="flex items-baseline gap-3">
          <h1 className="text-base font-semibold text-(--color-text-primary)">
            {title}
          </h1>
          <span className="text-xs text-(--color-text-tertiary)">
            {unreadCount} unread
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div
            className="mr-1 flex overflow-hidden rounded-md border border-(--color-border)"
            aria-label="Article layout"
          >
            <button
              type="button"
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              onClick={() => setViewMode("list")}
              className={`flex h-7 w-8 items-center justify-center ${
                viewMode === "list"
                  ? "bg-(--color-bg-tertiary) text-(--color-text-secondary)"
                  : "text-(--color-text-tertiary) hover:bg-(--color-bg-secondary)"
              }`}
            >
              <List size={15} />
            </button>
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              onClick={() => setViewMode("grid")}
              className={`flex h-7 w-8 items-center justify-center border-l border-(--color-border) ${
                viewMode === "grid"
                  ? "bg-(--color-bg-tertiary) text-(--color-text-secondary)"
                  : "text-(--color-text-tertiary) hover:bg-(--color-bg-secondary)"
              }`}
            >
              <Grid2X2 size={14} />
            </button>
            <button
              type="button"
              aria-label="Compact view"
              aria-pressed={viewMode === "compact"}
              onClick={() => setViewMode("compact")}
              className={`flex h-7 w-8 items-center justify-center border-l border-(--color-border) ${
                viewMode === "compact"
                  ? "bg-(--color-bg-tertiary) text-(--color-text-secondary)"
                  : "text-(--color-text-tertiary) hover:bg-(--color-bg-secondary)"
              }`}
            >
              <Rows3 size={14} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => setShowNewestFirst((newestFirst) => !newestFirst)}
            className="rounded-md border border-(--color-border) px-2.5 py-1.5 text-xs font-medium text-(--color-text-secondary) hover:bg-(--color-bg-secondary)"
          >
            {showNewestFirst ? "Newest" : "Oldest"}
          </button>
          <button
            type="button"
            onClick={() => setLastRefreshed(new Date())}
            title={
              lastRefreshed
                ? `Last checked ${lastRefreshed.toLocaleTimeString()}`
                : "Check sample feed"
            }
            className="flex items-center gap-1.5 rounded-md border border-(--color-border) px-2.5 py-1.5 text-xs font-medium text-(--color-text-secondary) hover:bg-(--color-bg-secondary)"
          >
            <RefreshCw size={13} />
            {lastRefreshed ? "Updated" : "Refresh"}
          </button>
          <button
            type="button"
            onClick={markAllRead}
            disabled={unreadArticles.size === 0}
            className="rounded-md border border-(--color-border) px-2.5 py-1.5 text-xs font-medium text-(--color-text-secondary) hover:bg-(--color-bg-secondary) disabled:cursor-default disabled:opacity-50"
          >
            Mark all read
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 border-b border-blue-100 bg-blue-50 py-2.5 text-xs font-medium text-blue-600">
        <span aria-hidden="true">↑</span>
        {lastRefreshed
          ? "Sample feeds checked just now"
          : "5 new items since your last visit"}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="px-5 pt-2.5 text-[11px] font-semibold uppercase tracking-wide text-(--color-text-tertiary)">
          Today
        </div>
        {filteredArticles.length ? (
          <div
            className={
              viewMode === "grid" ? "grid grid-cols-1 xl:grid-cols-2" : ""
            }
          >
            {filteredArticles.map(({ article, index }) => {
              const isUnread = unreadArticles.has(index);
              const isSaved = savedArticles.has(index);
              const compact = viewMode === "compact";

              return (
                <article
                  key={article.title}
                  className={`relative border-b border-(--color-border-subtle) ${
                    compact ? "py-2 pl-11 pr-4" : "py-3 pl-11 pr-4 sm:pr-6"
                  } ${viewMode === "grid" ? "border-r px-5 pl-11" : ""}`}
                >
                  {isUnread ? (
                    <span className="absolute left-6 top-[1.05rem] h-1.5 w-1.5 rounded-full bg-(--color-unread)" />
                  ) : null}
                  <div className="mb-1 flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2 text-xs text-(--color-text-tertiary)">
                      <span
                        className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] text-[9px] font-bold text-white"
                        style={{ backgroundColor: article.color }}
                      >
                        {article.source.charAt(0)}
                      </span>
                      <span className="truncate">{article.source}</span>
                      <span aria-hidden="true">·</span>
                      <span className="shrink-0">{article.age}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        aria-label={
                          isUnread
                            ? "Mark article as read"
                            : "Mark article as unread"
                        }
                        title={isUnread ? "Mark as read" : "Mark as unread"}
                        onClick={() => toggleUnread(index)}
                        className={`rounded p-1 hover:bg-(--color-bg-secondary) ${isUnread ? "text-(--color-accent)" : "text-(--color-text-tertiary)"}`}
                      >
                        <Check size={14} />
                      </button>
                      <button
                        type="button"
                        aria-label={
                          isSaved ? "Remove from saved" : "Save article"
                        }
                        aria-pressed={isSaved}
                        title={isSaved ? "Remove from saved" : "Save article"}
                        onClick={() => onToggleSaved(index)}
                        className={`rounded p-1 hover:bg-(--color-bg-secondary) ${isSaved ? "text-(--color-accent)" : "text-(--color-text-tertiary)"}`}
                      >
                        <Bookmark
                          size={14}
                          fill={isSaved ? "currentColor" : "none"}
                        />
                      </button>
                    </div>
                  </div>
                  <h2 className="mb-1 text-sm font-semibold leading-5 text-(--color-text-primary)">
                    {article.title}
                  </h2>
                  {!compact ? (
                    <p className="mb-2 max-w-5xl text-sm leading-5 text-(--color-text-secondary)">
                      {article.description}
                    </p>
                  ) : null}
                  <span
                    className={`inline-flex rounded px-1.5 py-0.5 text-[10px] font-medium ${article.tagStyle}`}
                  >
                    {article.tag}
                  </span>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="px-5 py-8 text-sm text-(--color-text-tertiary)">
            {normalizedSearch
              ? `No articles match “${search}”.`
              : selection.kind === "saved"
                ? "You haven't saved any articles yet."
                : "There are no sample articles in this feed yet."}
          </p>
        )}
      </div>
    </section>
  );
};

export default RSSContentArea;
