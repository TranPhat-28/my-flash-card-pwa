import { ToastContainer } from "react-toastify";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import CollectionPage from "./pages/CollectionPage";
import HomePage from "./pages/HomePage";
import RevisionPage from "./pages/RevisionPage";
import SettingsPage from "./pages/SettingsPage";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { setAppTheme } from "./store/slices/appThemeSlice";

function App() {
    const theme = useAppSelector((state) => state.appTheme);
    const dispatch = useAppDispatch();

    const handleThemeChange = (selectedTheme: typeof theme) =>
        dispatch(setAppTheme(selectedTheme));

    return (
        <BrowserRouter basename="/my-flash-card-pwa">
            <div
                data-theme={theme}
                className="min-h-screen bg-base-100 text-base-content"
            >
                <nav className="border-b border-base-300 bg-base-100">
                    <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-4">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                `rounded px-3 py-2 text-sm font-medium transition ${isActive ? "bg-primary text-primary-content" : "text-base-content hover:bg-base-200"}`
                            }
                        >
                            Home
                        </NavLink>
                        <NavLink
                            to="/collections"
                            className={({ isActive }) =>
                                `rounded px-3 py-2 text-sm font-medium transition ${isActive ? "bg-primary text-primary-content" : "text-base-content hover:bg-base-200"}`
                            }
                        >
                            Collections
                        </NavLink>
                        <NavLink
                            to="/revision"
                            className={({ isActive }) =>
                                `rounded px-3 py-2 text-sm font-medium transition ${isActive ? "bg-primary text-primary-content" : "text-base-content hover:bg-base-200"}`
                            }
                        >
                            Revision
                        </NavLink>
                        <NavLink
                            to="/settings"
                            className={({ isActive }) =>
                                `rounded px-3 py-2 text-sm font-medium transition ${isActive ? "bg-primary text-primary-content" : "text-base-content hover:bg-base-200"}`
                            }
                        >
                            Settings
                        </NavLink>
                    </div>
                </nav>

                <main className="mx-auto max-w-5xl px-4 py-8">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route
                            path="/collections"
                            element={<CollectionPage />}
                        />
                        <Route path="/revision" element={<RevisionPage />} />
                        <Route
                            path="/settings"
                            element={
                                <SettingsPage
                                    theme={theme}
                                    onThemeChange={handleThemeChange}
                                />
                            }
                        />
                    </Routes>
                </main>
                <ToastContainer
                    autoClose={800}
                    theme={theme === "dark" ? "dark" : "light"}
                />
            </div>
        </BrowserRouter>
    );
}

export default App;
