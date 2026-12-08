import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addCollection, editCollection } from "../store/slices/collectionSlice";
import { toast } from "react-toastify";

export const CollectionEditModal = ({
    setIsAddingOrEdittingCollection,
    collectionId,
}: {
    setIsAddingOrEdittingCollection: Dispatch<SetStateAction<boolean>>;
    collectionId?: string;
}) => {
    // If collectionId provided, load from store
    // Otherwise, leave the fields empty for creating a new collection
    const dispatch = useAppDispatch();
    const collection = useAppSelector((state) =>
        collectionId !== undefined
            ? state.collections.find(({ id }) => id === collectionId)
            : undefined,
    );

    const [collectionName, setCollectionName] = useState(
        collection?.name ?? "",
    );
    const [collectionDescription, setCollectionDescription] = useState(
        collection?.description ?? "",
    );
    const [nameError, setNameError] = useState("");
    const isEditing = collectionId !== undefined;
    const fieldIdSuffix = collectionId ?? "new";

    // Populate the form fields with the collection data when editing an existing collection
    useEffect(() => {
        if (collection) {
            setCollectionName(collection.name);
            setCollectionDescription(collection.description ?? "");
            setNameError("");
        }
    }, [collection]);

    // Save collection handler
    const handleSaveCollection = () => {
        const name = collectionName.trim();

        if (!name) {
            setNameError("Enter a collection name.");
            return;
        }

        const description = collectionDescription.trim();
        if (isEditing) {
            if (!collection) {
                toast.error("The collection could not be found.");
                return;
            }

            dispatch(
                editCollection({
                    id: collection.id,
                    changes: {
                        name,
                        description: description || undefined,
                    },
                }),
            );
            toast.success("Collection updated!");
        } else {
            dispatch(
                addCollection({
                    name,
                    description: description || undefined,
                    flashCards: [],
                }),
            );
            toast.success("Collection added!");
        }

        setCollectionName("");
        setCollectionDescription("");
        setNameError("");
        setIsAddingOrEdittingCollection(false);
    };

    return (
        <div className="space-y-3 rounded-lg border border-base-300 bg-base-100 p-4 text-base-content">
            <div className="space-y-1">
                <label
                    htmlFor={`collection-name-${fieldIdSuffix}`}
                    className="block text-sm font-medium"
                >
                    Collection name
                </label>
                <input
                    id={`collection-name-${fieldIdSuffix}`}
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
                            ? `collection-name-error-${fieldIdSuffix}`
                            : undefined
                    }
                    className="input input-bordered w-full"
                />
                {nameError && (
                    <p
                        id={`collection-name-error-${fieldIdSuffix}`}
                        role="alert"
                        className="text-sm text-error"
                    >
                        {nameError}
                    </p>
                )}
            </div>
            <div className="space-y-1">
                <label
                    htmlFor={`collection-description-${fieldIdSuffix}`}
                    className="block text-sm font-medium"
                >
                    Description
                </label>
                <input
                    id={`collection-description-${fieldIdSuffix}`}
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
                <button
                    type="button"
                    onClick={handleSaveCollection}
                    className="btn btn-primary"
                >
                    {isEditing ? "Save changes" : "Create collection"}
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setCollectionName("");
                        setCollectionDescription("");
                        setNameError("");
                        setIsAddingOrEdittingCollection(false);
                    }}
                    className="btn btn-ghost"
                >
                    Cancel
                </button>
            </div>
        </div>
    );
};
