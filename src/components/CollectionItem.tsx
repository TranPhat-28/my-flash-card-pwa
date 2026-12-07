import { useState } from "react";
import { useAppDispatch } from "../store/hooks";
import { removeCollection } from "../store/slices/collectionSlice";
import type { CollectionData } from "../store/types/collectionSlice/types";
import { FlashcardItem } from "./FlashcardItem";

export const CollectionItem = ({
    collection,
}: {
    collection: CollectionData;
}) => {
    const dispatch = useAppDispatch();
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="bg-pink-100 overflow-hidden rounded-lg border border-base-300 shadow-sm p-4 gap-4 flex flex-col">
            {/* Summary */}
            <div className="flex gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                    <h2 className="font-medium">{collection.name}</h2>
                    {collection.description && (
                        <p className="mt-1 text-sm">{collection.description}</p>
                    )}
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                    <span className="mr-2 text-sm">
                        {collection.flashCards.length} card(s)
                    </span>
                    <button
                        type="button"
                        className="btn btn-outline btn-primary btn-sm w-20"
                        onClick={() => setIsExpanded((expanded) => !expanded)}
                    >
                        {isExpanded ? "Collapse" : "Expand"}
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline btn-error btn-sm"
                        onClick={() =>
                            dispatch(removeCollection(collection.id))
                        }
                    >
                        Delete
                    </button>
                </div>
            </div>

            {/* Collapsible Content */}
            <div hidden={!isExpanded}>
                {collection.flashCards.length > 0 ? (
                    <ul className="divide-y divide-base-300">
                        {collection.flashCards.map((flashCard) => (
                            <FlashcardItem
                                key={flashCard.id}
                                flashcard={flashCard}
                            />
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm italic">
                        This collection has no flashcards yet.
                    </p>
                )}
            </div>
        </div>
    );
};
