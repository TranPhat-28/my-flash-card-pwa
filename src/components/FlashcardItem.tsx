import { useState, type FormEvent } from "react";
import { toast } from "react-toastify";
import { useAppDispatch } from "../store/hooks";
import {
    editFlashCard,
    removeFlashCard,
} from "../store/slices/collectionSlice";
import type { FlashCardData } from "../store/types/collectionSlice/types";

type FlashcardItemProps = {
    collectionId: string;
    flashcard: FlashCardData;
};

export const FlashcardItem = ({
    collectionId,
    flashcard,
}: FlashcardItemProps) => {
    const dispatch = useAppDispatch();
    const [isEditing, setIsEditing] = useState(false);
    const [term, setTerm] = useState(flashcard.term);
    const [definition, setDefinition] = useState(flashcard.definition);
    const [pronunciation, setPronunciation] = useState(
        flashcard.pronunciation ?? "",
    );
    const [exampleSentence, setExampleSentence] = useState(
        flashcard.exampleSentence ?? "",
    );
    const [error, setError] = useState("");

    const resetForm = () => {
        setTerm(flashcard.term);
        setDefinition(flashcard.definition);
        setPronunciation(flashcard.pronunciation ?? "");
        setExampleSentence(flashcard.exampleSentence ?? "");
        setError("");
    };

    const handleSave = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const normalizedTerm = term.trim();
        const normalizedDefinition = definition.trim();

        if (!normalizedTerm || !normalizedDefinition) {
            setError("Enter both a term and its definition.");
            return;
        }

        dispatch(
            editFlashCard({
                collectionId,
                flashCardId: flashcard.id,
                changes: {
                    term: normalizedTerm,
                    definition: normalizedDefinition,
                    pronunciation: pronunciation.trim() || undefined,
                    exampleSentence: exampleSentence.trim() || undefined,
                },
            }),
        );
        setIsEditing(false);
        toast.success("Flashcard updated!");
    };

    if (isEditing) {
        return (
            <form
                className="space-y-3 rounded border border-base-300 bg-base-100 p-4 text-base-content"
                onSubmit={handleSave}
                noValidate
            >
                <div>
                    <label
                        htmlFor={`flashcard-term-${flashcard.id}`}
                        className="mb-1 block text-sm font-medium"
                    >
                        Term
                    </label>
                    <input
                        id={`flashcard-term-${flashcard.id}`}
                        type="text"
                        className="input input-bordered w-full"
                        value={term}
                        autoFocus
                        aria-invalid={Boolean(error)}
                        aria-describedby={
                            error
                                ? `flashcard-error-${flashcard.id}`
                                : undefined
                        }
                        onChange={(event) => {
                            setTerm(event.target.value);
                            setError("");
                        }}
                    />
                </div>
                <div>
                    <label
                        htmlFor={`flashcard-definition-${flashcard.id}`}
                        className="mb-1 block text-sm font-medium"
                    >
                        Definition
                    </label>
                    <textarea
                        id={`flashcard-definition-${flashcard.id}`}
                        className="textarea textarea-bordered min-h-24 w-full"
                        value={definition}
                        aria-invalid={Boolean(error)}
                        aria-describedby={
                            error
                                ? `flashcard-error-${flashcard.id}`
                                : undefined
                        }
                        onChange={(event) => {
                            setDefinition(event.target.value);
                            setError("");
                        }}
                    />
                </div>
                <div>
                    <label
                        htmlFor={`flashcard-pronunciation-${flashcard.id}`}
                        className="mb-1 block text-sm font-medium"
                    >
                        Pronunciation (optional)
                    </label>
                    <input
                        id={`flashcard-pronunciation-${flashcard.id}`}
                        type="text"
                        className="input input-bordered w-full"
                        value={pronunciation}
                        onChange={(event) =>
                            setPronunciation(event.target.value)
                        }
                    />
                </div>
                <div>
                    <label
                        htmlFor={`flashcard-example-${flashcard.id}`}
                        className="mb-1 block text-sm font-medium"
                    >
                        Example sentence (optional)
                    </label>
                    <textarea
                        id={`flashcard-example-${flashcard.id}`}
                        className="textarea textarea-bordered min-h-24 w-full"
                        value={exampleSentence}
                        onChange={(event) =>
                            setExampleSentence(event.target.value)
                        }
                    />
                </div>
                {error && (
                    <p
                        id={`flashcard-error-${flashcard.id}`}
                        role="alert"
                        className="text-sm text-error"
                    >
                        {error}
                    </p>
                )}
                <div className="flex gap-2">
                    <button type="submit" className="btn btn-primary btn-sm">
                        Save changes
                    </button>
                    <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => {
                            resetForm();
                            setIsEditing(false);
                        }}
                    >
                        Cancel
                    </button>
                </div>
            </form>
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
                            resetForm();
                            setIsEditing(true);
                        }}
                    >
                        Edit
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline btn-error btn-sm"
                        onClick={() => {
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
