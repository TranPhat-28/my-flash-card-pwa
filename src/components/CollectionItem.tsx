import { useState, type FormEvent } from "react";
import { useAppDispatch } from "../store/hooks";
import {
    editCollection,
    removeCollection,
} from "../store/slices/collectionSlice";
import type { CollectionData } from "../store/types/collectionSlice/types";
import { FlashcardItem } from "./FlashcardItem";
import { toast } from "react-toastify";

export const CollectionItem = ({
    collection,
}: {
    collection: CollectionData;
}) => {
    const dispatch = useAppDispatch();
    const [isExpanded, setIsExpanded] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [collectionName, setCollectionName] = useState(collection.name);
    const [collectionDescription, setCollectionDescription] = useState(
        collection.description ?? "",
    );
    const [nameError, setNameError] = useState("");

    const resetEditForm = () => {
        setCollectionName(collection.name);
        setCollectionDescription(collection.description ?? "");
        setNameError("");
    };

    const handleSave = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const name = collectionName.trim();

        if (!name) {
            setNameError("Enter a collection name.");
            return;
        }

        dispatch(
            editCollection({
                id: collection.id,
                changes: {
                    name,
                    description: collectionDescription.trim() || undefined,
                },
            }),
        );
        setIsEditing(false);
        toast.success("Collection updated!");
    };

    return (
        <div className="flex flex-col gap-4 overflow-hidden rounded-lg border border-base-300 bg-base-200 p-4 text-base-content shadow-sm">
            {isEditing ? (
                <form className="space-y-3" onSubmit={handleSave} noValidate>
                    <div className="space-y-1">
                        <label
                            htmlFor={`collection-name-${collection.id}`}
                            className="block text-sm font-medium"
                        >
                            Collection name
                        </label>
                        <input
                            id={`collection-name-${collection.id}`}
                            type="text"
                            value={collectionName}
                            onChange={(event) => {
                                setCollectionName(event.target.value);
                                setNameError("");
                            }}
                            maxLength={100}
                            autoFocus
                            aria-invalid={Boolean(nameError)}
                            aria-describedby={
                                nameError
                                    ? `collection-name-error-${collection.id}`
                                    : undefined
                            }
                            className="input input-bordered w-full"
                        />
                        {nameError && (
                            <p
                                id={`collection-name-error-${collection.id}`}
                                role="alert"
                                className="text-sm text-error"
                            >
                                {nameError}
                            </p>
                        )}
                    </div>
                    <div className="space-y-1">
                        <label
                            htmlFor={`collection-description-${collection.id}`}
                            className="block text-sm font-medium"
                        >
                            Description
                        </label>
                        <input
                            id={`collection-description-${collection.id}`}
                            type="text"
                            value={collectionDescription}
                            onChange={(event) =>
                                setCollectionDescription(event.target.value)
                            }
                            maxLength={500}
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div className="flex gap-2">
                        <button type="submit" className="btn btn-primary">
                            Save changes
                        </button>
                        <button
                            type="button"
                            className="btn btn-ghost"
                            onClick={() => {
                                resetEditForm();
                                setIsEditing(false);
                            }}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            ) : (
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
                            onClick={() =>
                                setIsExpanded((expanded) => !expanded)
                            }
                        >
                            {isExpanded ? "Collapse" : "Expand"}
                        </button>
                        <button
                            type="button"
                            className="btn btn-outline btn-primary btn-sm w-full"
                            onClick={() => {
                                resetEditForm();
                                setIsEditing(true);
                            }}
                        >
                            Edit
                        </button>
                        <button
                            type="button"
                            className="btn btn-outline btn-error btn-sm w-full"
                            onClick={() => {
                                dispatch(removeCollection(collection.id));
                                toast.error("Collection deleted!");
                            }}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            )}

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
