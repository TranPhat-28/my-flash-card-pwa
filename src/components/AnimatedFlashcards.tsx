import { useState } from "react";
import type { FlashCardData } from "../store/types/collectionSlice/types";
import type { RevisionSettings } from "../types";

export const AnimatedFlashcards = ({
    flashcards,
    mode,
}: {
    flashcards: FlashCardData[];
    mode: RevisionSettings["mode"];
}) => {
    const [currentCardIndex, setCurrentCardIndex] = useState(0);
    const [isRevealed, setIsRevealed] = useState(false);
    const currentFlashcard = flashcards[currentCardIndex];
    const hasNextCard = currentCardIndex < flashcards.length - 1;

    const handleAdvance = () => {
        if (!isRevealed) {
            setIsRevealed(true);
            return;
        }

        if (hasNextCard) {
            setCurrentCardIndex((index) => index + 1);
            setIsRevealed(false);
        }
    };

    return (
        <>
            <div className="w-full flex-1 flex items-center justify-center p-10">
                <div className="bg-base-300 border rounded shadow flex h-full w-full items-center justify-center">
                    {currentFlashcard ? (
                        isRevealed ? (
                            <div className="space-y-4 p-6">
                                <div>
                                    <h2 className="font-semibold">Term</h2>
                                    <p>{currentFlashcard.term}</p>
                                </div>
                                <div>
                                    <h2 className="font-semibold">
                                        Definition
                                    </h2>
                                    <p className="whitespace-pre-wrap">
                                        {currentFlashcard.definition}
                                    </p>
                                </div>
                                {currentFlashcard.pronunciation && (
                                    <div>
                                        <h2 className="font-semibold">
                                            Pronunciation
                                        </h2>
                                        <p>{currentFlashcard.pronunciation}</p>
                                    </div>
                                )}
                                {currentFlashcard.exampleSentence && (
                                    <div>
                                        <h2 className="font-semibold">
                                            Example sentence
                                        </h2>
                                        <p className="whitespace-pre-wrap">
                                            {currentFlashcard.exampleSentence}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ) : mode === "forward" ? (
                            currentFlashcard.term
                        ) : (
                            currentFlashcard.definition
                        )
                    ) : (
                        "No flashcards in the selected collections."
                    )}
                </div>
            </div>
            <div className="w-full">
                <button
                    type="button"
                    className="btn btn-primary w-full h-20"
                    disabled={!currentFlashcard || (isRevealed && !hasNextCard)}
                    onClick={handleAdvance}
                >
                    {isRevealed ? "Next" : "Reveal"}
                </button>
            </div>
        </>
    );
};
