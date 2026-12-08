export type RevisionSettings = {
    mode: "forward" | "backward";
    selectedCollectionIds: string[];
};

export const isRevisionSettings = (
    value: unknown,
): value is RevisionSettings => {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const settings = value as Record<string, unknown>;

    return (
        (settings.mode === "forward" || settings.mode === "backward") &&
        Array.isArray(settings.selectedCollectionIds) &&
        settings.selectedCollectionIds.every(
            (collectionId) => typeof collectionId === "string",
        )
    );
};
