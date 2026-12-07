import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import CollectionPage from "./pages/CollectionPage";
import HomePage from "./pages/HomePage";
import RevisionPage from "./pages/RevisionPage";

function App() {
    return (
        <BrowserRouter basename="/my-flash-card-pwa">
            <div className="min-h-screen bg-slate-50 text-slate-900">
                <nav className="border-b border-slate-200 bg-white">
                    <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-4">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                `rounded px-3 py-2 text-sm font-medium transition ${isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"}`
                            }
                        >
                            Home
                        </NavLink>
                        <NavLink
                            to="/collections"
                            className={({ isActive }) =>
                                `rounded px-3 py-2 text-sm font-medium transition ${isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"}`
                            }
                        >
                            Collections
                        </NavLink>
                        <NavLink
                            to="/revision"
                            className={({ isActive }) =>
                                `rounded px-3 py-2 text-sm font-medium transition ${isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"}`
                            }
                        >
                            Revision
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
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
