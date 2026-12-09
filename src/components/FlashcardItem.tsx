import { useState } from "react";
import { toast } from "react-toastify";
import { useAppDispatch } from "../store/hooks";
import { removeFlashCard } from "../store/slices/collectionSlice";
import type { FlashCardData } from "../store/types/collectionSlice/types";
import { confirmDialog } from "./confirmPrompt";
import { FlashcardEditModal } from "./FlashcardEditModal";

export const FlashcardItem = ({
    collectionId,
    flashcard,
}: {
    collectionId: string;
    flashcard: FlashCardData;
}) => {
    const dispatch = useAppDispatch();

    const [isEditing, setIsEditing] = useState(false);

    if (isEditing) {
        return (
            <FlashcardEditModal
                collectionId={collectionId}
                flashCardId={flashcard.id}
                onClose={() => setIsEditing(false)}
            />
        );
    }

    return (
        <div className="rounded border border-base-300 bg-base-100 p-4 text-base-content">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="font-medium">{flashcard.term}</h3>
                    <p className="whitespace-pre-wrap text-sm">
                        {flashcard.definition}
                    </p>
                    {flashcard.pronunciation && (
                        <p className="text-sm text-base-content/70">
                            Pronunciation: {flashcard.pronunciation}
                        </p>
                    )}
                    {flashcard.exampleSentence && (
                        <p className="whitespace-pre-wrap text-sm text-base-content/70">
                            Example: {flashcard.exampleSentence}
                        </p>
                    )}
                </div>
                <div className="flex gap-2">
                    <button
                        type="button"
                        className="btn btn-outline btn-primary btn-sm"
                        onClick={() => {
                            setIsEditing(true);
                        }}
                    >
                        Edit
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline btn-error btn-sm"
                        onClick={async () => {
                            const confirmed = await confirmDialog({
                                title: "Delete term?",
                                message: `Are you sure you want to delete "${flashcard.term}"? This action cannot be undone.`,
                            });
                            if (!confirmed) {
                                return;
                            }

                            dispatch(
                                removeFlashCard({
                                    collectionId,
                                    flashCardId: flashcard.id,
                                }),
                            );
                            toast.error("Flashcard deleted!");
                        }}
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};
