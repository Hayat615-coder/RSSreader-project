import "../index.css";
import { Plus, Search, Slash, SquaresSubtract } from "lucide-react";
const RSSHeader = () => {
  const menu = ["Feed", "Digest", "Discover"];
  return (
    <header className="py-4 flex items-center justify-between border-b border-black/5 px-4">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-12 h-12 rounded-lg text-white flex justify-center items-center bg-(--color-accent-hover)">
            <SquaresSubtract />
          </div>
          <p className="font-bold text-lg">FrontePage</p>
        </div>
        <div className="flex gap-2">
          {menu.map((i) => (
            <button
              key={i}
              className="capitalize font-semibold px-2 py-1 text-(--color-text-tertiary) hover:bg-(--color-text-secondary)/30 hover:text-(--color-text-primary) rounded-lg"
            >
              {i}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="font-semibold flex gap-2 items-center justify-center p-2 text-(--color-text-tertiary) rounded-lg border-2 border-(--color-border) bg-(--color-text-secondary)/30">
          <Search className="text-md" />
          <input
            type="search"
            placeholder="Search articles..."
            className="overflow-hidden"
          />
          <button className="font-semibold bg-white text-sm flex items-center justify-center p-1 text-(--color-text-tertiary) rounded-sm border-2 border-(--color-border)">
            <Slash size={12} />
          </button>
        </div>

        <button className="font-semibold flex items-center justify-center p-2 text-(--color-text-tertiary) rounded-lg border-2 border-(--color-border)">
          <Plus />
        </button>

        <div className="w-12 h-12 rounded-lg text-white flex justify-center items-center bg-linear-to-br from-(--color-accent-hover) font-bold">
          SA
        </div>
      </div>
    </header>
  );
};

export default RSSHeader;
