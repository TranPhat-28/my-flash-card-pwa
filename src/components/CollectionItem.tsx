import { useState } from "react";
import { toast } from "react-toastify";
import { useAppDispatch } from "../store/hooks";
import { removeCollection } from "../store/slices/collectionSlice";
import type { CollectionData } from "../store/types/collectionSlice/types";
import { confirmDialog } from "./confirmPrompt";
import { FlashcardItem } from "./FlashcardItem";
import { CollectionEditModal } from "./CollectionEditModal";

export const CollectionItem = ({
    collection,
}: {
    collection: CollectionData;
}) => {
    const dispatch = useAppDispatch();
    const [isExpanded, setIsExpanded] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    if (isEditing) {
        return (
            <CollectionEditModal
                setIsAddingOrEdittingCollection={setIsEditing}
                collectionId={collection.id}
            />
        );
    }

    return (
        <div className="flex flex-col gap-4 overflow-hidden rounded-lg border border-base-300 bg-base-200 p-4 text-base-content shadow-sm">
            {/* Collection card summary header */}
            <div className="flex gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                    <h2 className="font-medium">{collection.name}</h2>
                    <p
                        className={`mt-1 text-sm ${isExpanded ? "" : "text-ellipsis overflow-hidden whitespace-nowrap"}`}
                    >
                        {collection.description ?? "No description"}
                    </p>
                    <span className="mr-2 text-sm w-full text-center italic">
                        {collection.flashCards.length} card(s)
                    </span>
                </div>
                <div className="flex flex-col items-center gap-2 w-20">
                    <button
                        type="button"
                        className="btn btn-outline btn-primary btn-sm w-full"
                        onClick={() => setIsExpanded((expanded) => !expanded)}
                    >
                        {isExpanded ? "Collapse" : "Expand"}
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline btn-primary btn-sm w-full"
                        onClick={() => {
                            setIsEditing(true);
                        }}
                    >
                        Edit
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline btn-error btn-sm w-full"
                        onClick={async () => {
                            const confirmed = await confirmDialog({
                                title: "Delete collection?",
                                message: `Are you sure you want to delete "${collection.name}"? This action cannot be undone.`,
                            });
                            if (!confirmed) {
                                return;
                            }

                            dispatch(removeCollection(collection.id));
                            toast.error("Collection deleted!");
                        }}
                    >
                        Delete
                    </button>
                </div>
            </div>

            {/* Collapsible Content */}
            <div hidden={!isExpanded}>
                {collection.flashCards.length > 0 ? (
                    <div className="flex flex-col gap-2 mt-4">
                        {collection.flashCards.map((flashCard) => (
                            <FlashcardItem
                                key={flashCard.id}
                                collectionId={collection.id}
                                flashcard={flashCard}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="text-sm italic">
                        This collection has no flashcards yet.
                    </p>
                )}
            </div>
        </div>
    );
};
