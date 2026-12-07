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
                className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white transition hover:bg-slate-700"
            >
                Add collection
            </button>
        );
    }

    return (
        <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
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
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                />
                {nameError && (
                    <p
                        id="collection-name-error"
                        role="alert"
                        className="text-sm text-red-600"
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
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                />
            </div>
            <div className="flex gap-2">
                <button
                    type="button"
                    onClick={handleCreateCollection}
                    className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white transition hover:bg-slate-700"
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
                    className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100"
                >
                    Cancel
                </button>
            </div>
        </div>
    );
};
