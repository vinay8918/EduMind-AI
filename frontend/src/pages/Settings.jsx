
import { Settings as SettingsIcon, Sparkles } from "lucide-react";

function Settings() {
    return (
        <div className="dashboard">
            <div className="welcome">
                <div>
                    <span className="welcome-tag">
                        <Sparkles size={15} />
                        PREFERENCES
                    </span>

                    <h1>Settings</h1>

                    <p>
                        Manage your EduMind AI workspace.
                    </p>
                </div>
            </div>

            <div className="documents-empty">
                <div className="empty-icon">
                    <SettingsIcon size={30} />
                </div>

                <h3>Settings coming soon</h3>

                <p>
                    Application preferences and customization
                    options will be available here.
                </p>
            </div>
        </div>
    );
}

export default Settings;
