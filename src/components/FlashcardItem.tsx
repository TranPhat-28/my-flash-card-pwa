import type { FlashCardData } from "../store/types/collectionSlice/types";

export const FlashcardItem = ({ flashcard }: { flashcard: FlashCardData }) => {
    return (
        <div className="rounded border border-base-300 bg-base-100 p-4 text-base-content">
            <h3 className="font-medium">{flashcard.term}</h3>
        </div>
    );
};
