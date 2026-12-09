import {
    confirmable,
    type ConfirmDialogProps as ReactConfirmDialogProps,
} from "react-confirm";

export type ConfirmDialogOptions = {
    title: string;
    message: string;
    confirmLabel?: string;
};

const ConfirmationPrompt = ({
    show,
    proceed,
    title,
    message,
    confirmLabel = "Delete",
}: ReactConfirmDialogProps<ConfirmDialogOptions, boolean>) => (
    <div
        className={`modal ${show ? "modal-open" : ""}`}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-message"
    >
        <div className="modal-box">
            <h2 id="confirm-dialog-title" className="text-lg font-bold">
                {title}
            </h2>
            <p id="confirm-dialog-message" className="py-4">
                {message}
            </p>
            <div className="modal-action">
                <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => proceed(false)}
                    autoFocus
                >
                    Cancel
                </button>
                <button
                    type="button"
                    className="btn btn-error"
                    onClick={() => proceed(true)}
                >
                    {confirmLabel}
                </button>
            </div>
        </div>
        <button
            type="button"
            className="modal-backdrop"
            aria-label="Cancel confirmation"
            onClick={() => proceed(false)}
        />
    </div>
);

export const ConfirmDialog = confirmable(ConfirmationPrompt);
