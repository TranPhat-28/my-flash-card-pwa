import type { CollectionData } from "../store/types/collectionSlice/types";

export const CollectionItem = ({
    collection,
}: {
    collection: CollectionData;
}) => {
    return (
        <li className="rounded-lg border border-slate-200 bg-white p-4 shadow">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="font-medium">{collection.name}</h2>
                    <p className="mt-1 text-sm text-slate-600">
                        {collection.description}
                    </p>
                </div>
                <span className="shrink-0 text-sm text-slate-500">
                    {collection.flashCards.length}{" "}
                    {collection.flashCards.length === 1 ? "card" : "cards"}
                </span>
            </div>
        </li>
    );
};
