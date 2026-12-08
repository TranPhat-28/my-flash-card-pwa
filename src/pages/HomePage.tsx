import { useState } from "react";
import { Link } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import { PageHeader } from "../components/PageHeader";
import { FlashcardEditModal } from "../components/FlashcardEditModal";

function HomePage() {
    const collections = useAppSelector((state) => state.collections);
    const [collectionId, setCollectionId] = useState("");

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
                        onChange={(event) =>
                            setCollectionId(event.target.value)
                        }
                    >
                        <option value="">Choose a collection</option>
                        {collections.map((collection) => (
                            <option key={collection.id} value={collection.id}>
                                {collection.name}
                            </option>
                        ))}
                    </select>
                </div>
                <FlashcardEditModal collectionId={collectionId || undefined} />
            </div>
        </section>
    );
}

export default HomePage;
