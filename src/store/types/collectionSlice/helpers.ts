import { getLocalStorageItem } from "../../../storage/localStorage";
import { isCollectionData } from "./typeGuards";
import { collectionsStorageKey, type CollectionData } from "./types";

export const readPersistedCollections = (): CollectionData[] | undefined => {
    const savedCollections = getLocalStorageItem(collectionsStorageKey);

    if (savedCollections === null) {
        return undefined;
    }

    let parsedCollections: unknown;

    try {
        parsedCollections = JSON.parse(savedCollections);
    } catch (error) {
        console.error(
            "Unable to parse saved collections from localStorage.",
            error,
        );
        return undefined;
    }

    if (
        !Array.isArray(parsedCollections) ||
        !parsedCollections.every(isCollectionData)
    ) {
        console.error(
            "Saved collections in localStorage have an invalid format.",
        );
        return undefined;
    }

    return parsedCollections;
};
