import { useState } from "react";
import { CollectionEditModal } from "./CollectionEditModal";

export const AddCollectionButton = () => {
    const [isAddingCollection, setIsAddingCollection] = useState(false);

    // Not clicking the "Add collection" button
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

    // Clicking the "Add collection" button
    // will show the modal to add a collection
    return (
        <CollectionEditModal
            setIsAddingOrEdittingCollection={setIsAddingCollection}
        />
    );
};
