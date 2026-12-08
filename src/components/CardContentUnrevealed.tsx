import type { FlashCardData } from "../store/types/collectionSlice/types";
import type { RevisionSettings } from "../types";

export const CardContentUnrevealed = ({
    cardData,
    mode,
}: {
    cardData: FlashCardData;
    mode: RevisionSettings["mode"];
}) => {
    return (
        <div className="bg-base-300 border rounded shadow flex h-full w-full items-center justify-center p-6 text-center">
            {mode === "forward" ? (
                <div>
                    <p>Term:</p>
                    <p className="text-2xl font-bold">{cardData.term}</p>
                </div>
            ) : (
                <div>
                    <p>Definition:</p>
                    <p className="text-2xl font-bold">{cardData.definition}</p>
                </div>
            )}
        </div>
    );
};
