import { useNavigate } from "react-router-dom";

export const RevisionMode = () => {
    const navigate = useNavigate();

    return (
        <div className="fixed left-0 top-0 z-50 h-screen w-screen overflow-hidden bg-base-100 text-base-content">
            <header className="flex justify-end p-4">
                <button
                    type="button"
                    className="btn btn-ghost btn-square"
                    aria-label="Exit revision mode"
                    onClick={() => navigate("/revision")}
                >
                    X
                </button>
            </header>
            <main className="p-6">Revision Mode</main>
        </div>
    );
};
