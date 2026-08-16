import { NavLink, Outlet } from "react-router-dom";
import { Home, Search, Library, Music2 } from "lucide-react";

const navItems = [
  {
    name: "Home",
    path: "/",
    icon: Home,
  },
  {
    name: "Search",
    path: "/search",
    icon: Search,
  },
  {
    name: "Library",
    path: "/library",
    icon: Library,
  },
];

const Layout = () => {
  return (
    <div className="min-h-screen bg-background text-text-primary">
      <aside className="fixed left-0 top-0 hidden h-screen w-64 flex-col border-r border-elevated bg-surface p-6 md:flex">
        <div className="mb-10 flex items-center gap-3">
          <Music2 className="h-7 w-7 text-accent" />
          <span className="font-display text-xl font-bold">MusicApp</span>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 transition-colors ${
                    isActive
                      ? "bg-elevated text-accent"
                      : "text-text-muted hover:bg-elevated hover:text-text-primary"
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-10">
          <div className="mb-3 px-4 text-xs font-semibold uppercase tracking-wider text-text-muted">
            Playlists
          </div>

          <div className="rounded-xl border border-elevated p-4 text-sm text-text-muted">
            Playlist list coming soon...
          </div>
        </div>
      </aside>

      <main className="min-h-screen pb-[170px] md:ml-64">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-50 h-[90px] border-t border-elevated bg-surface">
        {/* Persistent player — UI will be added later */}
      </div>
    </div>
  );
};

export default Layout;
