
import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    MessageSquare,
    FileText,
    Settings
} from "lucide-react";

function Sidebar() {
    return (
        <aside className="sidebar">

            <h3>MENU</h3>

            <NavLink
                to="/"
                end
                className={({ isActive }) =>
                    `side-link ${isActive ? "active" : ""}`
                }
            >
                <LayoutDashboard size={19} />
                <span>Dashboard</span>
            </NavLink>

            <NavLink
                to="/chat"
                className={({ isActive }) =>
                    `side-link ${isActive ? "active" : ""}`
                }
            >
                <MessageSquare size={19} />
                <span>AI Chat</span>
            </NavLink>

            <NavLink
                to="/documents"
                className={({ isActive }) =>
                    `side-link ${isActive ? "active" : ""}`
                }
            >
                <FileText size={19} />
                <span>My Documents</span>
            </NavLink>

            <NavLink
                to="/settings"
                className={({ isActive }) =>
                    `side-link ${isActive ? "active" : ""}`
                }
            >
                <Settings size={19} />
                <span>Settings</span>
            </NavLink>

        </aside>
    );
}

export default Sidebar;
