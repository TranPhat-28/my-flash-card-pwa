import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addFlashCard, editFlashCard } from "../store/slices/collectionSlice";
import type { FlashCardData } from "../store/types/collectionSlice/types";

export const FlashcardEditModal = ({
    collectionId,
    flashCardId,
    onClose,
}: {
    collectionId?: string;
    flashCardId?: string;
    onClose?: () => void;
}) => {
    // If collectionId and flashcardId provided, load from store
    // Otherwise, leave the fields empty for creating a new term
    const dispatch = useAppDispatch();
    const collection = useAppSelector((state) =>
        state.collections.find(({ id }) => id === collectionId),
    );
    const hasCollections = useAppSelector(
        (state) => state.collections.length > 0,
    );
    const flashcard =
        flashCardId !== undefined
            ? collection?.flashCards.find(({ id }) => id === flashCardId)
            : undefined;

    const [term, setTerm] = useState(flashcard?.term ?? "");
    const [definition, setDefinition] = useState(flashcard?.definition ?? "");
    const [pronunciation, setPronunciation] = useState(
        flashcard?.pronunciation ?? "",
    );
    const [exampleSentence, setExampleSentence] = useState(
        flashcard?.exampleSentence ?? "",
    );
    const [error, setError] = useState("");
    const fieldIdSuffix = flashCardId ?? `${collectionId ?? "new"}-new`;

    // Populate the form fields with the term data when editing an existing term
    useEffect(() => {
        if (flashcard) {
            setTerm(flashcard.term);
            setDefinition(flashcard.definition);
            setPronunciation(flashcard.pronunciation ?? "");
            setExampleSentence(flashcard.exampleSentence ?? "");
            setError("");
        }
    }, [flashcard]);

    // Save term handler
    const handleSave = () => {
        const normalizedTerm = term.trim();
        const normalizedDefinition = definition.trim();

        if (!normalizedTerm || !normalizedDefinition) {
            setError("Enter both a term and its definition.");
            return;
        }

        const changes: Omit<FlashCardData, "id"> = {
            term: normalizedTerm,
            definition: normalizedDefinition,
            pronunciation: pronunciation.trim() || undefined,
            exampleSentence: exampleSentence.trim() || undefined,
        };

        if (flashCardId !== undefined) {
            if (!collectionId || !flashcard) {
                toast.error("The flashcard could not be found.");
                return;
            }

            dispatch(
                editFlashCard({
                    collectionId,
                    flashCardId,
                    changes,
                }),
            );
            toast.success("Flashcard updated!");
        } else {
            if (!collectionId || !collection) {
                setError("Choose a collection for this term.");
                return;
            }

            dispatch(
                addFlashCard({
                    collectionId,
                    flashCard: changes,
                }),
            );
            toast.success("Flashcard added!");
        }

        setTerm("");
        setDefinition("");
        setPronunciation("");
        setExampleSentence("");
        setError("");
        onClose?.();
    };

    return (
        <div className="space-y-3 rounded border border-base-300 bg-base-100 p-4 text-base-content">
            <div>
                <label
                    htmlFor={`flashcard-term-${fieldIdSuffix}`}
                    className="mb-1 block text-sm font-medium"
                >
                    Term
                </label>
                <input
                    id={`flashcard-term-${fieldIdSuffix}`}
                    type="text"
                    className="input input-bordered w-full"
                    value={term}
                    autoFocus
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                        error ? `flashcard-error-${fieldIdSuffix}` : undefined
                    }
                    onChange={(event) => {
                        setTerm(event.target.value);
                        setError("");
                    }}
                />
            </div>
            <div>
                <label
                    htmlFor={`flashcard-definition-${fieldIdSuffix}`}
                    className="mb-1 block text-sm font-medium"
                >
                    Definition
                </label>
                <textarea
                    id={`flashcard-definition-${fieldIdSuffix}`}
                    className="textarea textarea-bordered min-h-24 w-full"
                    value={definition}
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                        error ? `flashcard-error-${fieldIdSuffix}` : undefined
                    }
                    onChange={(event) => {
                        setDefinition(event.target.value);
                        setError("");
                    }}
                />
            </div>
            <div>
                <label
                    htmlFor={`flashcard-pronunciation-${fieldIdSuffix}`}
                    className="mb-1 block text-sm font-medium"
                >
                    Pronunciation (optional)
                </label>
                <input
                    id={`flashcard-pronunciation-${fieldIdSuffix}`}
                    type="text"
                    className="input input-bordered w-full"
                    value={pronunciation}
                    onChange={(event) => setPronunciation(event.target.value)}
                />
            </div>
            <div>
                <label
                    htmlFor={`flashcard-example-${fieldIdSuffix}`}
                    className="mb-1 block text-sm font-medium"
                >
                    Example sentence (optional)
                </label>
                <textarea
                    id={`flashcard-example-${fieldIdSuffix}`}
                    className="textarea textarea-bordered min-h-24 w-full"
                    value={exampleSentence}
                    onChange={(event) => setExampleSentence(event.target.value)}
                />
            </div>
            {error && (
                <p
                    id={`flashcard-error-${fieldIdSuffix}`}
                    role="alert"
                    className="text-sm text-error"
                >
                    {error}
                </p>
            )}
            <div className="flex gap-2">
                <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={handleSave}
                    disabled={
                        flashCardId !== undefined ? !flashcard : !hasCollections
                    }
                >
                    {flashCardId !== undefined ? "Save changes" : "Add term"}
                </button>
                {onClose && (
                    <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                )}
            </div>
        </div>
    );
};
