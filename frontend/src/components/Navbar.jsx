
import {
    GraduationCap,
    Sparkles,
    CircleCheck
} from "lucide-react";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="brand">
                <div className="brand-icon">
                    <GraduationCap size={27} />
                </div>

                <div className="brand-text">
                    <span>EduMind AI</span>
                    <small>LEARN SMARTER</small>
                </div>
            </div>

            <div className="nav-right">
                <span className="ai-label">
                    <Sparkles size={16} />
                    AI Learning Assistant
                </span>

                <div className="nav-status">
                    <CircleCheck size={15} />
                    <span>Workspace</span>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
