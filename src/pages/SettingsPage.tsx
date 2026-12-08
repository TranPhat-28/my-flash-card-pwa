import { PageHeader } from "../components/PageHeader";
import { appThemes, type AppTheme } from "../theme";

type SettingsPageProps = {
    theme: AppTheme;
    onThemeChange: (theme: AppTheme) => void;
};

function SettingsPage({ theme, onThemeChange }: SettingsPageProps) {
    return (
        <section className="space-y-6">
            <PageHeader
                heading="Settings"
                description="Manage your app settings and customization."
            />

            <div className="space-y-3 rounded-lg border border-base-300 bg-base-200 p-6">
                <label
                    htmlFor="app-theme"
                    className="block font-medium text-base-content"
                >
                    App theme
                </label>
                <select
                    id="app-theme"
                    className="select select-bordered w-full"
                    value={theme}
                    onChange={(event) => {
                        const selectedTheme = appThemes.find(
                            (appTheme) => appTheme === event.target.value,
                        );

                        if (selectedTheme) {
                            onThemeChange(selectedTheme);
                        }
                    }}
                >
                    {appThemes.map((appTheme) => (
                        <option key={appTheme} value={appTheme}>
                            {appTheme[0].toUpperCase() + appTheme.slice(1)}
                        </option>
                    ))}
                </select>
                <div role="alert" className="alert alert-info alert-soft">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        className="h-6 w-6 shrink-0 stroke-current"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                    </svg>
                    <span>Selected theme is saved on your device.</span>
                </div>
            </div>

            <div className="space-y-3 rounded-lg border border-base-300 bg-base-200 p-6">
                <label
                    htmlFor="app-theme"
                    className="block font-medium text-base-content"
                >
                    Archived Collection
                </label>
                <p>
                    Archived collections will be moved to Archived menu.
                    Archived collections will not be shown in the revision mode.
                    You can restore them from Archived section.
                </p>
                <div role="alert" className="alert alert-info alert-soft">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        className="h-6 w-6 shrink-0 stroke-current"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                    </svg>
                    <span>Feature coming soon. Stay tuned! 🫡</span>
                </div>
            </div>
            <div className="space-y-3 rounded-lg border border-base-300 bg-base-200 p-6">
                <label
                    htmlFor="app-theme"
                    className="block font-medium text-base-content"
                >
                    Cloud Sync
                </label>
                <p>
                    Allows you to sync your collections across multiple devices.
                    You can enable cloud sync by signing in with your account.
                    Your data will be securely stored in the cloud and
                    accessible from any device.
                </p>
                <div role="alert" className="alert alert-info alert-soft">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        className="h-6 w-6 shrink-0 stroke-current"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                    </svg>
                    <span>Feature coming soon. Stay tuned! 🫡</span>
                </div>
            </div>
        </section>
    );
}

export default SettingsPage;
