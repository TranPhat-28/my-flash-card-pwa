import { useEffect, useState } from "react";
import type { FlashCardData } from "../store/types/collectionSlice/types";
import type { RevisionSettings } from "../types";
import { CardContentUnrevealed } from "./CardContentUnrevealed";
import { CardContentRevealed } from "./CardContentRevealed";

export const AnimatedFlashcards = ({
    flashcards,
    mode,
    onComplete,
}: {
    flashcards: FlashCardData[];
    mode: RevisionSettings["mode"];
    onComplete: () => void;
}) => {
    // Flashcard data
    const [currentCardIndex, setCurrentCardIndex] = useState(0);
    const [isRevealed, setIsRevealed] = useState(false);
    const [transitionPhase, setTransitionPhase] = useState<
        "idle" | "fade-out" | "fade-in"
    >("idle");
    const currentFlashcard = flashcards[currentCardIndex];
    const hasNextCard = currentCardIndex < flashcards.length - 1;
    const isTransitioning = transitionPhase !== "idle";
    const actionButtonText = !isRevealed
        ? "Reveal"
        : hasNextCard
          ? "Next"
          : "Done";

    useEffect(() => {
        if (transitionPhase !== "fade-in") {
            return;
        }

        const frameId = window.requestAnimationFrame(() =>
            setTransitionPhase("idle"),
        );

        return () => window.cancelAnimationFrame(frameId);
    }, [transitionPhase]);

    // Handle button click
    const handleAdvance = () => {
        if (!currentFlashcard || isTransitioning) {
            return;
        }

        if (isRevealed) {
            if (hasNextCard) {
                setTransitionPhase("fade-out");
            } else {
                onComplete();
            }
        } else {
            setIsRevealed(true);
        }
    };

    return (
        <>
            <div className="w-full flex-1 flex items-center justify-center p-10">
                <div
                    className={`perspective-distant h-full w-full transition-opacity duration-200 ease-in-out motion-reduce:duration-[1ms] ${isTransitioning ? "opacity-0" : "opacity-100"}`}
                    onTransitionEnd={(event) => {
                        if (
                            event.propertyName === "opacity" &&
                            transitionPhase === "fade-out"
                        ) {
                            setCurrentCardIndex((index) => index + 1);
                            setIsRevealed(false);
                            setTransitionPhase("fade-in");
                        }
                    }}
                >
                    <div
                        className={`relative h-full w-full transform-3d motion-reduce:transition-none ${
                            isTransitioning
                                ? "transition-none"
                                : "transition-transform duration-500 ease-in-out"
                        } ${isRevealed ? "rotate-y-180" : "rotate-y-0"}`}
                    >
                        {currentFlashcard ? (
                            <>
                                <div className="absolute inset-0 backface-hidden">
                                    <CardContentUnrevealed
                                        cardData={currentFlashcard}
                                        mode={mode}
                                    />
                                </div>
                                <div className="absolute inset-0 rotate-y-180 backface-hidden">
                                    <CardContentRevealed
                                        cardData={currentFlashcard}
                                    />
                                </div>
                            </>
                        ) : (
                            <div className="bg-base-300 border rounded shadow flex h-full w-full items-center justify-center p-6 text-center">
                                No flashcards in the selected collections.
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {/* Action button */}
            <div className="w-full">
                <button
                    type="button"
                    className="btn btn-primary w-full h-20 text-xl"
                    onClick={handleAdvance}
                    disabled={isTransitioning}
                >
                    {actionButtonText}
                </button>
            </div>
        </>
    );
};
