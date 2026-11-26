import { useState, type FormEvent } from "react";
import { Plus, Search, SquaresSubtract } from "lucide-react";
import type { AddedFeed, ReaderSection } from "./types";

type RSSHeaderProps = {
  activeSection: ReaderSection;
  onSectionChange: (section: ReaderSection) => void;
  onSearchChange: (value: string) => void;
  onAddFeed: (feed: AddedFeed) => boolean;
};

const RSSHeader = ({
  activeSection,
  onSectionChange,
  onSearchChange,
  onAddFeed,
}: RSSHeaderProps) => {
  const [isAddFeedOpen, setIsAddFeedOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [feedTitle, setFeedTitle] = useState("");
  const [feedUrl, setFeedUrl] = useState("");
  const [formError, setFormError] = useState("");
  const menu: ReaderSection[] = ["Feed", "Digest", "Discover"];

  const submitFeed = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let parsedUrl: URL;

    try {
      parsedUrl = new URL(feedUrl.trim());
    } catch {
      setFormError("Enter a valid feed URL.");
      return;
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      setFormError("Feed URLs must use HTTP or HTTPS.");
      return;
    }

    const added = onAddFeed({
      title: feedTitle.trim(),
      feedUrl: parsedUrl.toString(),
    });
    if (!added) {
      setFormError("That feed has already been added.");
      return;
    }
    setFeedTitle("");
    setFeedUrl("");
    setFormError("");
    setIsAddFeedOpen(false);
  };

  return (
    <header className="relative z-10 flex h-14 items-center justify-between border-b border-(--color-border) bg-white px-5">
      <div className="flex min-w-0 items-center gap-5">
        <div className="flex shrink-0 items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-(--color-accent) text-white">
            <SquaresSubtract size={18} strokeWidth={2.5} />
          </div>
          <p className="text-base font-bold tracking-tight text-(--color-text-primary)">
            Frontpage
          </p>
        </div>
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {menu.map((section) => (
            <button
              key={section}
              type="button"
              onClick={() => onSectionChange(section)}
              aria-current={activeSection === section ? "page" : undefined}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                activeSection === section
                  ? "bg-(--color-bg-tertiary) text-(--color-text-primary)"
                  : "text-(--color-text-secondary) hover:bg-(--color-bg-secondary)"
              }`}
            >
              {section}
            </button>
          ))}
        </nav>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <label className="flex h-8 w-40 items-center gap-2 rounded-lg border border-(--color-border) bg-(--color-bg-secondary) px-2.5 text-(--color-text-tertiary) sm:w-48">
          <Search size={16} />
          <input
            type="search"
            placeholder="Search articles..."
            aria-label="Search articles"
            onChange={(event) => onSearchChange(event.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm text-(--color-text-primary) outline-none placeholder:text-(--color-text-tertiary)"
          />
          <span className="rounded border border-(--color-border) bg-white px-1 text-xs leading-4">
            /
          </span>
        </label>
        <div className="relative">
          <button
            type="button"
            aria-label="Add feed"
            aria-expanded={isAddFeedOpen}
            onClick={() => {
              setIsAddFeedOpen((open) => !open);
              setIsProfileOpen(false);
              setFormError("");
            }}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-(--color-border) text-(--color-text-secondary) hover:bg-(--color-bg-secondary)"
          >
            <Plus size={18} />
          </button>
          {isAddFeedOpen ? (
            <form
              onSubmit={submitFeed}
              className="absolute right-0 top-10 w-72 rounded-lg border border-(--color-border) bg-white p-4 shadow-lg"
            >
              <h2 className="mb-3 text-sm font-semibold text-(--color-text-primary)">
                Add a feed
              </h2>
              <label className="mb-2 block text-xs font-medium text-(--color-text-secondary)">
                Feed name
                <input
                  required
                  value={feedTitle}
                  onChange={(event) => setFeedTitle(event.target.value)}
                  className="mt-1 w-full rounded-md border border-(--color-border) px-2.5 py-2 text-sm outline-none focus:border-(--color-accent)"
                />
              </label>
              <label className="mb-3 block text-xs font-medium text-(--color-text-secondary)">
                Feed URL
                <input
                  required
                  type="url"
                  value={feedUrl}
                  onChange={(event) => setFeedUrl(event.target.value)}
                  placeholder="https://example.com/feed.xml"
                  className="mt-1 w-full rounded-md border border-(--color-border) px-2.5 py-2 text-sm outline-none focus:border-(--color-accent)"
                />
              </label>
              {formError ? (
                <p role="alert" className="mb-2 text-xs text-(--color-error)">
                  {formError}
                </p>
              ) : null}
              <button
                type="submit"
                className="w-full rounded-md bg-(--color-accent) px-3 py-2 text-sm font-medium text-white hover:bg-(--color-accent-hover)"
              >
                Add feed
              </button>
            </form>
          ) : null}
        </div>
        <div className="relative">
          <button
            type="button"
            aria-label="User profile"
            aria-expanded={isProfileOpen}
            onClick={() => {
              setIsProfileOpen((open) => !open);
              setIsAddFeedOpen(false);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-xs font-semibold text-white"
          >
            MS
          </button>
          {isProfileOpen ? (
            <div className="absolute right-0 top-10 w-52 rounded-lg border border-(--color-border) bg-white p-3 shadow-lg">
              <p className="text-sm font-semibold text-(--color-text-primary)">
                Morgan Smith
              </p>
              <p className="mt-1 text-xs text-(--color-text-tertiary)">
                Personal workspace
              </p>
              <button
                type="button"
                onClick={() => setIsProfileOpen(false)}
                className="mt-3 w-full rounded-md border border-(--color-border) px-3 py-1.5 text-left text-xs text-(--color-text-secondary) hover:bg-(--color-bg-secondary)"
              >
                Close profile menu
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
};

export default RSSHeader;
