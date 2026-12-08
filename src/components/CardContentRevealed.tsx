import type { FlashCardData } from "../store/types/collectionSlice/types";

export const CardContentRevealed = ({
    cardData,
}: {
    cardData: FlashCardData;
}) => {
    return (
        <div className="bg-base-300 border rounded shadow flex h-full w-full items-center justify-center overflow-y-auto p-6">
            <div className="space-y-4">
                <div>
                    <h2 className="font-semibold">Term</h2>
                    <p>{cardData.term}</p>
                </div>
                <div>
                    <h2 className="font-semibold">Definition</h2>
                    <p className="whitespace-pre-wrap">{cardData.definition}</p>
                </div>
                {cardData.pronunciation && (
                    <div>
                        <h2 className="font-semibold">Pronunciation</h2>
                        <p>{cardData.pronunciation}</p>
                    </div>
                )}
                {cardData.exampleSentence && (
                    <div>
                        <h2 className="font-semibold">Example sentence</h2>
                        <p className="whitespace-pre-wrap">
                            {cardData.exampleSentence}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};
