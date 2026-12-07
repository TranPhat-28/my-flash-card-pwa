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
                <div
                    className="rounded-lg border border-sky-200 bg-sky-50 p-4 text-slate-700"
                    role="status"
                >
                    <span>
                        Create a collection before adding a term.{" "}
                        <Link
                            to="/collections"
                            className="font-medium text-sky-700 underline underline-offset-2 hover:text-sky-900"
                        >
                            Go to collections
                        </Link>
                    </span>
                </div>
            )}

            {/* New Term Form */}
            <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-6 text-slate-900 shadow-sm">
                <div>
                    <label
                        htmlFor="collection"
                        className="mb-1 block text-sm font-medium"
                    >
                        Collection
                    </label>
                    <select
                        id="collection"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-100 disabled:text-slate-500"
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
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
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
                        className="min-h-24 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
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
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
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
                        className="min-h-24 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        value={exampleSentence}
                        onChange={(event) =>
                            setExampleSentence(event.target.value)
                        }
                    />
                </div>

                {error && (
                    <p role="alert" className="text-sm text-red-600">
                        {error}
                    </p>
                )}

                <button
                    type="button"
                    className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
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
