import { useAppSelector } from "../store/hooks";
import { CollectionItem } from "./CollectionItem";

export const CollectionsList = () => {
    const collections = useAppSelector((state) => state.collections);

    if (collections.length === 0) {
        return (
            <p className="rounded-lg border border-dashed border-base-300 p-6 text-center text-base-content/70">
                No collections yet. Add one to get started.
            </p>
        );
    }

    return collections.map((collection) => (
        <CollectionItem key={collection.id} collection={collection} />
    ));
};
