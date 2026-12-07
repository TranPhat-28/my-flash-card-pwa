import { useState } from "react";
import { toast } from "react-toastify";
import { useAppDispatch } from "../store/hooks";
import { addCollection } from "../store/slices/collectionSlice";

export const AddCollectionButton = () => {
    const [isAddingCollection, setIsAddingCollection] = useState(false);
    const dispatch = useAppDispatch();

    const [collectionName, setCollectionName] = useState("");
    const [collectionDescription, setCollectionDescription] = useState("");
    const [nameError, setNameError] = useState("");

    const handleCreateCollection = () => {
        const name = collectionName.trim();

        if (!name) {
            setNameError("Enter a collection name.");
            return;
        }

        const description = collectionDescription.trim();
        dispatch(
            addCollection({
                name,
                description: description || undefined,
                flashCards: [],
            }),
        );
        toast.success("Collection added!");
        setCollectionName("");
        setCollectionDescription("");
        setNameError("");
        setIsAddingCollection(false);
    };

    if (!isAddingCollection) {
        return (
            <button
                type="button"
                onClick={() => setIsAddingCollection(true)}
                className="btn btn-primary"
            >
                Add collection
            </button>
        );
    }

    return (
        <div className="space-y-3 rounded-lg border border-base-300 bg-base-100 p-4 text-base-content">
            <div className="space-y-1">
                <label
                    htmlFor="collection-name"
                    className="block text-sm font-medium"
                >
                    Collection name
                </label>
                <input
                    id="collection-name"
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
                        nameError ? "collection-name-error" : undefined
                    }
                    className="input input-bordered w-full"
                />
                {nameError && (
                    <p
                        id="collection-name-error"
                        role="alert"
                        className="text-sm text-error"
                    >
                        {nameError}
                    </p>
                )}
            </div>
            <div className="space-y-1">
                <label
                    htmlFor="collection-description"
                    className="block text-sm font-medium"
                >
                    Description
                </label>
                <input
                    id="collection-description"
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
                    onClick={handleCreateCollection}
                    className="btn btn-primary"
                >
                    Create collection
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setCollectionName("");
                        setCollectionDescription("");
                        setNameError("");
                        setIsAddingCollection(false);
                    }}
                    className="btn btn-ghost"
                >
                    Cancel
                </button>
            </div>
        </div>
    );
};
