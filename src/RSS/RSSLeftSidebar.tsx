import { useState } from "react";
import { Bookmark, CheckCircle2, ChevronDown, Circle } from "lucide-react";
import data from "../Datas/sample-feeds.json";
import type { AddedFeed, FeedFilter } from "./types";

type RSSLeftSidebarProps = {
  selection: FeedFilter;
  savedCount: number;
  customFeeds: AddedFeed[];
  onSelect: (filter: FeedFilter) => void;
};

const categoryColors = ["#3b82f6", "#ec4899", "#f59e0b", "#6366f1", "#8b5cf6"];

const categoryCounts: Record<string, number> = {
  Frontend: 14,
  Design: 11,
  "Backend & DevOps": 8,
  "General Tech": 6,
  "AI & ML": 8,
};

const feedCounts: Record<string, number> = {
  "CSS-Tricks": 3,
  "Smashing Magazine": 4,
  "Josh W. Comeau": 2,
  "Kent C. Dodds": 2,
  "web.dev": 3,
  "Sidebar.io": 5,
  "Nielsen Norman Group": 2,
  "Figma Blog": 2,
  "UX Collective": 2,
};

const feedColors = [
  "#ef4444",
  "#dc2626",
  "#4f46e5",
  "#2563eb",
  "#0284c7",
  "#8b5cf6",
];

const RSSLeftSidebar = ({
  selection,
  savedCount,
  customFeeds,
  onSelect,
}: RSSLeftSidebarProps) => {
  const [expandedCategories, setExpandedCategories] = useState([0, 1]);

  const toggleCategory = (index: number) => {
    setExpandedCategories((current) =>
      current.includes(index)
        ? current.filter((categoryIndex) => categoryIndex !== index)
        : [...current, index],
    );
  };

  return (
    <aside className="flex h-full w-56 shrink-0 flex-col border-r border-(--color-border) bg-(--color-bg-secondary) px-3 py-3 sm:w-60">
      <nav
        className="space-y-1 border-b border-(--color-border) pb-3"
        aria-label="Feed filters"
      >
        <button
          type="button"
          onClick={() => onSelect({ kind: "all" })}
          aria-current={selection.kind === "all" ? "page" : undefined}
          className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-sm ${
            selection.kind === "all"
              ? "bg-(--color-accent-subtle) font-semibold text-(--color-accent)"
              : "text-(--color-text-secondary) hover:bg-(--color-bg-tertiary)"
          }`}
        >
          <span className="flex items-center gap-2">
            <Circle size={15} strokeWidth={2.5} />
            All Items
          </span>
          <span className="text-xs">47</span>
        </button>
        <button
          type="button"
          onClick={() => onSelect({ kind: "saved" })}
          aria-current={selection.kind === "saved" ? "page" : undefined}
          className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-sm ${
            selection.kind === "saved"
              ? "bg-(--color-accent-subtle) font-semibold text-(--color-accent)"
              : "text-(--color-text-secondary) hover:bg-(--color-bg-tertiary)"
          }`}
        >
          <span className="flex items-center gap-2">
            <Bookmark size={15} />
            Saved
          </span>
          <span className="text-xs text-(--color-text-tertiary)">
            {savedCount}
          </span>
        </button>
      </nav>

      {customFeeds.length ? (
        <section className="mt-4">
          <h2 className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wide text-(--color-text-tertiary)">
            Your feeds
          </h2>
          {customFeeds.map((feed, index) => (
            <button
              key={feed.feedUrl}
              type="button"
              onClick={() => onSelect({ kind: "feed", value: feed.title })}
              aria-current={
                selection.kind === "feed" && selection.value === feed.title
                  ? "page"
                  : undefined
              }
              className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs ${
                selection.kind === "feed" && selection.value === feed.title
                  ? "bg-(--color-accent-subtle) text-(--color-accent)"
                  : "text-(--color-text-secondary) hover:bg-(--color-bg-tertiary)"
              }`}
            >
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[3px] bg-indigo-500 text-[9px] font-bold text-white">
                {feed.title.charAt(0) || index + 1}
              </span>
              <span className="truncate">{feed.title}</span>
            </button>
          ))}
        </section>
      ) : null}

      <section className="mt-4 flex-1 overflow-y-auto">
        <h2 className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wide text-(--color-text-tertiary)">
          Categories
        </h2>
        <div className="space-y-0.5">
          {data.categories.map((category, categoryIndex) => {
            const isExpanded = expandedCategories.includes(categoryIndex);

            return (
              <div key={category.name}>
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-current={
                    selection.kind === "category" &&
                    selection.value === category.name
                      ? "page"
                      : undefined
                  }
                  onClick={() => {
                    onSelect({ kind: "category", value: category.name });
                    toggleCategory(categoryIndex);
                  }}
                  className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm ${
                    selection.kind === "category" &&
                    selection.value === category.name
                      ? "bg-(--color-accent-subtle) text-(--color-accent)"
                      : "text-(--color-text-secondary) hover:bg-(--color-bg-tertiary)"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Circle
                      size={9}
                      fill={
                        categoryColors[categoryIndex % categoryColors.length]
                      }
                      color={
                        categoryColors[categoryIndex % categoryColors.length]
                      }
                    />
                    <span className="truncate">{category.name}</span>
                  </span>
                  <span className="ml-2 flex items-center gap-1.5">
                    <span className="text-xs text-(--color-text-tertiary)">
                      {categoryCounts[category.name] ?? 0}
                    </span>
                    <ChevronDown
                      size={12}
                      className={`text-(--color-text-tertiary) transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    />
                  </span>
                </button>

                {isExpanded &&
                  category.feeds.map((feed, feedIndex) => (
                    <button
                      key={feed.feedUrl}
                      type="button"
                      onClick={() =>
                        onSelect({ kind: "feed", value: feed.title })
                      }
                      aria-current={
                        selection.kind === "feed" &&
                        selection.value === feed.title
                          ? "page"
                          : undefined
                      }
                      className={`flex w-full items-center justify-between rounded-md py-1.5 pl-7 pr-2 text-left text-xs ${
                        selection.kind === "feed" &&
                        selection.value === feed.title
                          ? "bg-(--color-accent-subtle) text-(--color-accent)"
                          : "text-(--color-text-secondary) hover:bg-(--color-bg-tertiary)"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] text-[9px] font-bold text-white"
                          style={{
                            backgroundColor:
                              feedColors[feedIndex % feedColors.length],
                          }}
                        >
                          {feed.title.charAt(0)}
                        </span>
                        <span className="truncate">{feed.title}</span>
                      </span>
                      {feedCounts[feed.title] ? (
                        <span className="ml-2 text-xs text-(--color-text-tertiary)">
                          {feedCounts[feed.title]}
                        </span>
                      ) : null}
                    </button>
                  ))}
              </div>
            );
          })}
        </div>
      </section>

      <div className="flex items-center gap-2 border-t border-(--color-border) px-2 pt-4 text-xs text-(--color-text-secondary)">
        <CheckCircle2 size={14} className="text-(--color-success)" />
        All feeds healthy
      </div>
    </aside>
  );
};

export default RSSLeftSidebar;
