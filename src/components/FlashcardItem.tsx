import type { FlashCardData } from "../store/types/collectionSlice/types";

export const FlashcardItem = ({ flashcard }: { flashcard: FlashCardData }) => {
    return (
        <div className="border rounded p-4">
            <h3 className="font-medium">{flashcard.term}</h3>
        </div>
    );
};
