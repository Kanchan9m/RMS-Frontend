import {
  LayoutDashboard,
  Store,
  CreditCard,
  LogOut,
  Bell,
  Menu,
  X,
  ChevronDown,
  Settings,
} from "lucide-react";

import {
  NavLink,
  Outlet,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function OwnerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/owner/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Restaurants",
      path: "/owner/restaurants",
      icon: Store,
    },
    {
      name: "Subscription",
      path: "/owner/pricing",
      icon: CreditCard,
    },
  ];

  const ownerName =
    user?.name ||
    user?.username ||
    user?.email?.split("@")[0] ||
    "Restaurant Owner";

  const getInitials = () => {
    return ownerName
      .split(/[\s._-]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0))
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
    navigate("/login");
  };

  const getPageTitle = () => {
    const path = location.pathname;

    if (/^\/owner\/restaurants\/[^/]+\/edit\/?$/.test(path)) {
      return "Edit Restaurant";
    }

    if (/^\/owner\/restaurants\/[^/]+\/?$/.test(path)) {
      return "Restaurant Details";
    }

    if (path === "/owner/restaurants") {
      return "Restaurants";
    }

    if (path === "/owner/restaurants/add") {
      return "Add Restaurant";
    }

    if (path.startsWith("/owner/pricing")) {
      return "Subscription";
    }

    if (path.startsWith("/owner/dashboard")) {
      return "Dashboard";
    }

    if (path.startsWith("/owner/profile")) {
      return "Profile";
    }

    return "Owner Dashboard";
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Mobile overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[268px] flex-col border-r border-slate-200 bg-white transition-transform duration-300 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="flex h-[85px] shrink-0 items-center justify-between border-b border-slate-200 px-6">
          <button
            type="button"
            onClick={() => navigate("/owner/dashboard")}
            className="text-left"
          >
            <h1 className="text-xl font-bold tracking-tight text-slate-950">
              Feasthub
            </h1>
            <p className="mt-0.5 text-xs text-slate-400">
              Owner Panel
            </p>
          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-5">
          <p className="mb-3 px-3 text-xs font-medium uppercase tracking-wide text-slate-400">
            Main
          </p>

          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-orange-50 text-orange-600"
                        : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                    }`
                  }
                >
                  <Icon size={19} strokeWidth={1.8} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* Owner information at bottom */}
        <div className="shrink-0 border-t border-slate-200 p-4">
          <div className="flex items-center gap-3 px-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 font-semibold text-orange-600">
              {getInitials()}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">
                {ownerName}
              </p>
              <p className="text-xs text-slate-400">
                Restaurant Owner
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="min-h-screen lg:ml-[268px]">

        {/* Top navbar */}
        <header className="sticky top-0 z-30 flex h-[85px] items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">

          {/* Page title */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
            >
              <Menu size={20} />
            </button>

            <div className="min-w-0">
              <p className="hidden text-xs font-medium text-slate-400 sm:block">
                Restaurant Management System
              </p>
              <h2 className="truncate text-base font-semibold text-slate-950 sm:mt-1 sm:text-lg">
                {getPageTitle()}
              </h2>
            </div>
          </div>

          {/* Notifications and profile */}
          <div className="flex shrink-0 items-center gap-3">

            <button
              type="button"
              aria-label="Notifications"
              className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-500 ring-2 ring-white" />
            </button>

            {/* Profile dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-expanded={profileOpen}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 shadow-sm transition hover:border-orange-200 sm:gap-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-xs font-bold text-white">
                  {getInitials()}
                </div>

                <div className="hidden max-w-[120px] text-left sm:block">
                  <p className="truncate text-xs font-bold text-slate-900">
                    {ownerName}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Owner
                  </p>
                </div>

                <ChevronDown
                  size={15}
                  className="hidden text-slate-400 sm:block"
                />
              </button>

              {profileOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close profile menu"
                    onClick={() => setProfileOpen(false)}
                    className="fixed inset-0 z-40 cursor-default"
                  />

                  <div className="absolute right-0 top-14 z-50 w-60 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                    <div className="border-b border-slate-100 px-3 py-3">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {ownerName}
                      </p>
                      <p className="truncate text-xs text-slate-400">
                        {user?.email || "Owner account"}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate("/owner/profile");
                      }}
                      className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-slate-600 hover:bg-slate-50"
                    >
                      <Settings size={17} />
                      Profile / Settings
                    </button>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={17} />
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Current page */}
        <main className="min-h-[calc(100vh-85px)] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default OwnerLayout;