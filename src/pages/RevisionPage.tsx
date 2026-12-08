import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { useAppSelector } from "../store/hooks";

function RevisionPage() {
    const navigate = useNavigate();
    const collections = useAppSelector((state) => state.collections);
    const [mode, setMode] = useState<"forward" | "backward">("forward");
    const [selectedCollectionIds, setSelectedCollectionIds] = useState(
        () => new Set(collections.map(({ id }) => id)),
    );
    const selectedCollectionsCount = collections.filter(({ id }) =>
        selectedCollectionIds.has(id),
    ).length;
    const areAllCollectionsSelected =
        collections.length > 0 &&
        selectedCollectionsCount === collections.length;
    const areSomeCollectionsSelected =
        selectedCollectionsCount > 0 && !areAllCollectionsSelected;

    const toggleCollection = (collectionId: string) => {
        setSelectedCollectionIds((selectedIds) => {
            const nextSelectedIds = new Set(selectedIds);

            if (nextSelectedIds.has(collectionId)) {
                nextSelectedIds.delete(collectionId);
            } else {
                nextSelectedIds.add(collectionId);
            }

            return nextSelectedIds;
        });
    };

    return (
        <section className="space-y-6">
            <PageHeader
                heading="Revision Mode"
                description="Revise all the vocabulary you've learned so far."
            />

            <div className="space-y-2 rounded-lg border border-base-300 bg-base-200 p-4">
                <h2 className="text-xl font-semibold">Mode</h2>
                <div className="grid grid-cols-2 gap-2">
                    <label className="flex h-full cursor-pointer items-start gap-3 rounded-lg border border-base-300 bg-base-100 p-3">
                        <input
                            type="radio"
                            name="revision-mode"
                            value="forward"
                            className="radio radio-primary mt-1"
                            checked={mode === "forward"}
                            onChange={() => setMode("forward")}
                        />
                        <span>
                            <span className="font-medium">Forward</span>
                            <span className="mt-1 block text-sm text-base-content/70">
                                Show the term, then the definition.
                            </span>
                        </span>
                    </label>
                    <label className="flex h-full cursor-pointer items-start gap-3 rounded-lg border border-base-300 bg-base-100 p-3">
                        <input
                            type="radio"
                            name="revision-mode"
                            value="backward"
                            className="radio radio-primary mt-1"
                            checked={mode === "backward"}
                            onChange={() => setMode("backward")}
                        />
                        <span>
                            <span className="font-medium">Backward</span>
                            <span className="mt-1 block text-sm text-base-content/70">
                                Show the definition, then the term.
                            </span>
                        </span>
                    </label>
                </div>
            </div>

            <div className="space-y-3 rounded-lg border border-base-300 bg-base-200 p-4">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="text-xl font-semibold">Revision Scope</h2>

                    <label className="flex shrink-0 cursor-pointer items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            className="checkbox checkbox-primary checkbox-sm"
                            checked={areAllCollectionsSelected}
                            ref={(element) => {
                                if (element) {
                                    element.indeterminate =
                                        areSomeCollectionsSelected;
                                }
                            }}
                            onChange={(event) =>
                                setSelectedCollectionIds(
                                    event.target.checked
                                        ? new Set(
                                              collections.map(({ id }) => id),
                                          )
                                        : new Set(),
                                )
                            }
                        />
                        <span>Select all</span>
                    </label>
                </div>
                {collections.length > 0 ? (
                    <>
                        <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
                            {collections.map((collection) => (
                                <label
                                    key={collection.id}
                                    className="flex cursor-pointer items-center gap-3 rounded-lg border border-base-300 bg-base-100 p-3"
                                >
                                    <input
                                        type="checkbox"
                                        className="checkbox checkbox-primary checkbox-sm"
                                        checked={selectedCollectionIds.has(
                                            collection.id,
                                        )}
                                        onChange={() =>
                                            toggleCollection(collection.id)
                                        }
                                    />
                                    <span className="min-w-0">
                                        <span className="block font-medium">
                                            {collection.name}
                                        </span>
                                        <span className="block text-sm text-base-content/70">
                                            {collection.flashCards.length}{" "}
                                            card(s)
                                        </span>
                                    </span>
                                </label>
                            ))}
                        </div>
                    </>
                ) : (
                    <p className="text-sm text-base-content/70" role="status">
                        No collections available. Create a collection to choose
                        a revision scope.
                    </p>
                )}
            </div>

            <div className="flex w-full">
                <button
                    type="button"
                    className="btn btn-primary w-full"
                    disabled={selectedCollectionsCount === 0}
                    onClick={() =>
                        navigate("/revision-mode", {
                            state: {
                                mode,
                                selectedCollectionIds: [
                                    ...selectedCollectionIds,
                                ],
                            },
                        })
                    }
                >
                    Start
                </button>
            </div>
        </section>
    );
}

export default RevisionPage;
