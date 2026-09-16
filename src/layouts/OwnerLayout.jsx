import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
    Menu,
    X,
    LayoutDashboard,
    Store,
    CreditCard,
    User,
    LogOut
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function OwnerLayout() {

    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const navItems = [
        {
            name: "Dashboard",
            path: "/owner/dashboard",
            icon: LayoutDashboard,
        },
        {
            name: "All Restaurants",
            path: "/owner/restaurants",
            icon: Store,
        },
        {
            name: "Pricing",
            path: "/owner/pricing",
            icon: CreditCard,
        },
        {
            name: "Profile",
            path: "/owner/profile",
            icon: User,
        },
    ];

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Mobile Header */}
            <div className="lg:hidden bg-white border-b px-4 py-3 flex items-center justify-between">

                <button
                    onClick={() => setSidebarOpen(true)}
                    className="p-2 rounded-lg hover:bg-gray-100"
                >
                    <Menu size={22} />
                </button>

                <h1 className="font-bold text-lg">
                    Restaurant RMS
                </h1>

                <div className="w-8" />

            </div>


            {/* Sidebar */}
            <aside
                className={`
                    fixed
                    inset-y-0
                    left-0
                    z-50
                    w-64
                    bg-white
                    border-r
                    transform
                    transition-transform
                    duration-300
                    lg:translate-x-0
                    ${sidebarOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                    }
                `}
            >

                {/* Logo */}
                <div className="h-16 px-6 flex items-center justify-between border-b">

                    <div>
                        <h1 className="text-xl font-bold text-gray-900">
                            Restaurant RMS
                        </h1>

                        <p className="text-xs text-gray-500">
                            Owner Portal
                        </p>
                    </div>

                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden p-1 rounded hover:bg-gray-100"
                    >
                        <X size={20} />
                    </button>

                </div>


                {/* Navigation */}
                <nav className="p-4 space-y-1">

                    {navItems.map((item) => {

                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `
                                    flex
                                    items-center
                                    gap-3
                                    px-4
                                    py-3
                                    rounded-lg
                                    text-sm
                                    font-medium
                                    transition
                                    ${
                                        isActive
                                            ? "bg-blue-50 text-blue-600"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                    }
                                    `
                                }
                            >
                                <Icon size={19} />

                                <span>
                                    {item.name}
                                </span>

                            </NavLink>
                        );
                    })}

                </nav>


                {/* Bottom Section */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t">

                    <div className="mb-3 px-3">

                        <p className="text-sm font-medium text-gray-900 truncate">
                            {user?.username || "Owner"}
                        </p>

                        <p className="text-xs text-gray-500 truncate">
                            {user?.email || ""}
                        </p>

                    </div>

                    <button
                        onClick={handleLogout}
                        className="
                            w-full
                            flex
                            items-center
                            gap-3
                            px-4
                            py-3
                            text-sm
                            text-red-600
                            rounded-lg
                            hover:bg-red-50
                        "
                    >
                        <LogOut size={19} />

                        Logout
                    </button>

                </div>

            </aside>


            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/30 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}


            {/* Main Content */}
            <main className="lg:ml-64 min-h-screen">

                <Outlet />

            </main>

        </div>
    );
}

export default OwnerLayout;