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

            <div className="max-w-lg space-y-3 rounded-lg border border-base-300 bg-base-200 p-6">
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
                <p className="text-sm text-base-content/70">
                    Your selected theme is saved on this device.
                </p>
            </div>
        </section>
    );
}

export default SettingsPage;
