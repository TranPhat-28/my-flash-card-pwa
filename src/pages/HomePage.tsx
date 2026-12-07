import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addFlashCard } from "../store/slices/collectionSlice";
import type { FlashCardData } from "../store/types/collectionSlice/types";
import { PageHeader } from "../components/PageHeader";

function HomePage() {
    const collections = useAppSelector((state) => state.collections);
    const dispatch = useAppDispatch();
    const [collectionId, setCollectionId] = useState("");
    const [term, setTerm] = useState("");
    const [definition, setDefinition] = useState("");
    const [pronunciation, setPronunciation] = useState("");
    const [exampleSentence, setExampleSentence] = useState("");
    const [error, setError] = useState("");

    const handleAddTerm = () => {
        const normalizedTerm = term.trim();
        const normalizedDefinition = definition.trim();

        if (!normalizedTerm || !normalizedDefinition) {
            setError("Enter both a term and its definition.");
            return;
        }

        const selectedCollection = collections.find(
            (collection) => collection.id === collectionId,
        );

        if (!selectedCollection) {
            setError("Choose a collection for this term.");
            return;
        }

        const flashCard: Omit<FlashCardData, "id"> = {
            term: normalizedTerm,
            definition: normalizedDefinition,
        };
        const normalizedPronunciation = pronunciation.trim();
        const normalizedExampleSentence = exampleSentence.trim();

        if (normalizedPronunciation) {
            flashCard.pronunciation = normalizedPronunciation;
        }
        if (normalizedExampleSentence) {
            flashCard.exampleSentence = normalizedExampleSentence;
        }

        dispatch(
            addFlashCard({
                collectionId: selectedCollection.id,
                flashCard,
            }),
        );
        toast.success("Term added!");
        setCollectionId("");
        setTerm("");
        setDefinition("");
        setPronunciation("");
        setExampleSentence("");
        setError("");
    };

    return (
        <section className="space-y-6">
            <PageHeader
                heading="Welcome back!"
                description="Add a new term to one of your collections."
            />

            {/* No Collection notice. */}
            {collections.length === 0 && (
                <div className="alert alert-info" role="status">
                    <span>
                        Create a collection before adding a term.{" "}
                        <Link
                            to="/collections"
                            className="link link-primary font-bold"
                        >
                            Go to collections
                        </Link>
                    </span>
                </div>
            )}

            {/* New Term Form */}
            <div className="space-y-4 rounded-lg border border-base-300 bg-base-200 p-6 text-base-content shadow-sm">
                <div>
                    <label
                        htmlFor="collection"
                        className="mb-1 block text-sm font-medium"
                    >
                        Collection
                    </label>
                    <select
                        id="collection"
                        className="select select-bordered w-full"
                        value={collectionId}
                        disabled={collections.length === 0}
                        onChange={(event) => {
                            setCollectionId(event.target.value);
                            setError("");
                        }}
                    >
                        <option value="">Choose a collection</option>
                        {collections.map((collection) => (
                            <option key={collection.id} value={collection.id}>
                                {collection.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="term"
                        className="mb-1 block text-sm font-medium"
                    >
                        Term
                    </label>
                    <input
                        id="term"
                        type="text"
                        className="input input-bordered w-full"
                        value={term}
                        onChange={(event) => {
                            setTerm(event.target.value);
                            setError("");
                        }}
                    />
                </div>

                <div>
                    <label
                        htmlFor="definition"
                        className="mb-1 block text-sm font-medium"
                    >
                        Definition
                    </label>
                    <textarea
                        id="definition"
                        className="textarea textarea-bordered min-h-24 w-full"
                        value={definition}
                        onChange={(event) => {
                            setDefinition(event.target.value);
                            setError("");
                        }}
                    />
                </div>

                <div>
                    <label
                        htmlFor="pronunciation"
                        className="mb-1 block text-sm font-medium"
                    >
                        Pronunciation (optional)
                    </label>
                    <input
                        id="pronunciation"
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
                        htmlFor="example-sentence"
                        className="mb-1 block text-sm font-medium"
                    >
                        Example sentence (optional)
                    </label>
                    <textarea
                        id="example-sentence"
                        className="textarea textarea-bordered min-h-24 w-full"
                        value={exampleSentence}
                        onChange={(event) =>
                            setExampleSentence(event.target.value)
                        }
                    />
                </div>

                {error && (
                    <p role="alert" className="text-sm text-error">
                        {error}
                    </p>
                )}

                <button
                    type="button"
                    className="btn btn-primary"
                    disabled={collections.length === 0}
                    onClick={handleAddTerm}
                >
                    Add term
                </button>
            </div>
        </section>
    );
}

export default HomePage;
