import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { shuffle } from "fast-shuffle";
import Confetti from "react-confetti";
import { isRevisionSettings } from "../types";
import { isCollectionData } from "../store/types/collectionSlice/typeGuards";
import { useAppSelector } from "../store/hooks";
import { AnimatedFlashcards } from "../components/AnimatedFlashcards";

export const RevisionMode = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [isExiting, setIsExiting] = useState(false);
    const [isRevisionDone, setIsRevisionDone] = useState(false);

    // Read data from store
    const collections = useAppSelector((store) => store.collections);
    const settings = isRevisionSettings(state) ? state : undefined;
    const resolvedCollections = useMemo(
        () =>
            settings
                ? settings.selectedCollectionIds.map((collectionId) =>
                      collections.find(({ id }) => id === collectionId),
                  )
                : [],
        [collections, settings],
    );
    const selectedCollections = useMemo(
        () => resolvedCollections.filter(isCollectionData),
        [resolvedCollections],
    );

    // Validate settings and data before proceeding
    const hasValidCollectionScope =
        settings !== undefined &&
        settings.selectedCollectionIds.length > 0 &&
        new Set(settings.selectedCollectionIds).size ===
            settings.selectedCollectionIds.length &&
        settings.selectedCollectionIds.every(
            (collectionId) => collectionId.trim().length > 0,
        ) &&
        selectedCollections.length === settings.selectedCollectionIds.length &&
        resolvedCollections.length === settings.selectedCollectionIds.length;

    const hasValidSettings = settings !== undefined && hasValidCollectionScope;
    const hasRedirected = useRef(false);
    const shuffledFlashcards = useMemo(() => {
        if (!hasValidSettings) {
            return [];
        }

        const allFlashcards = selectedCollections.flatMap(
            ({ flashCards }) => flashCards,
        );

        return shuffle(allFlashcards);
    }, [hasValidSettings, selectedCollections]);

    // Redirect to Revision Page if settings or data are invalid
    useEffect(() => {
        if (!hasValidSettings && !hasRedirected.current) {
            hasRedirected.current = true;
            toast.error(
                "Invalid revision settings or collection data. Please configure again.",
            );
            navigate("/revision", { replace: true });
        }
    }, [hasValidSettings, navigate]);

    // Do not render the component if settings or data are invalid
    if (!hasValidSettings) {
        return null;
    }

    return (
        <div
            className={`revision-mode-enter fixed left-0 top-0 z-50 flex h-screen w-screen flex-col overflow-hidden 
                bg-base-100 text-base-content ${isExiting ? "revision-mode-exit pointer-events-none" : ""}`}
            onAnimationEnd={(event) => {
                if (isExiting && event.animationName === "revisionModeExit") {
                    navigate("/revision");
                }
            }}
        >
            {isRevisionDone && (
                <Confetti
                    className="pointer-events-none"
                    width={window.innerWidth}
                    height={window.innerHeight}
                    numberOfPieces={220}
                    recycle={false}
                    tweenDuration={1500}
                />
            )}
            <header className="flex justify-end p-4">
                <button
                    type="button"
                    className="btn btn-outline btn-error btn-square"
                    aria-label="Exit revision mode"
                    onClick={() => setIsExiting(true)}
                >
                    X
                </button>
            </header>
            {/* Card container */}
            <main className="flex flex-col flex-1 p-6 gap-20">
                {isRevisionDone ? (
                    <section
                        className="flex flex-1 flex-col items-center justify-center gap-6 text-center"
                        role="status"
                    >
                        <div className="flex flex-col gap-2 opacity-100 transition-opacity duration-500 ease-out starting:opacity-0 motion-reduce:transition-none">
                            <h1 className="text-4xl font-bold">
                                Revision done!
                            </h1>

                            <p className="text-sm italic">
                                Great job! Keep up the good work.
                            </p>
                        </div>
                        <button
                            type="button"
                            className="btn btn-primary text-xl"
                            onClick={() => setIsExiting(true)}
                        >
                            Exit
                        </button>
                    </section>
                ) : (
                    <AnimatedFlashcards
                        flashcards={shuffledFlashcards}
                        mode={settings.mode}
                        onComplete={() => setIsRevisionDone(true)}
                    />
                )}
            </main>
        </div>
    );
};
