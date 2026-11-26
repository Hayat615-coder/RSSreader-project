export type FeedFilter =
  | { kind: "all" }
  | { kind: "saved" }
  | { kind: "category"; value: string }
  | { kind: "feed"; value: string };

export type ReaderSection = "Feed" | "Digest" | "Discover";

export type AddedFeed = {
  title: string;
  feedUrl: string;
};
