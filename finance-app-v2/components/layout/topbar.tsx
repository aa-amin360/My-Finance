import { Bell, Menu, Search } from "lucide-react";

interface TopbarProps {
  onMenuClick: () => void;
}

export function Topbar({
  onMenuClick,
}: TopbarProps) {
  return (
    <header className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white lg:hidden"
        >
          <Menu size={18} />
        </button>

        <div className="hidden items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 md:flex">
          <Search
            size={18}
            className="text-zinc-500"
          />

          <input
            type="text"
            placeholder="Search transactions..."
            className="bg-transparent text-sm outline-none placeholder:text-zinc-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white transition hover:bg-zinc-100">
          <Bell size={18} />
        </button>

        <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-3 py-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 font-semibold text-white">
            A
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-zinc-900">
              Aminul
            </p>

            <p className="text-xs text-zinc-500">
              Personal Account
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}