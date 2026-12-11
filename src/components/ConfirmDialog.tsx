
import { useEffect, useRef } from "react";

interface ConfirmDialogProps {
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
}

function ConfirmDialog({
    title,
    message,
    onConfirm,
    onCancel
}: ConfirmDialogProps) {

    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        dialog?.showModal();

        return () => {
            dialog?.close();
        };
    }, []);

    return (
        <dialog
            ref={dialogRef}
            className="confirm-dialog"
            aria-labelledby="dialog-title"
            aria-describedby="dialog-message"
            onCancel={(event) => {
                event.preventDefault();
                onCancel();
            }}
        >
            <h2 id="dialog-title">{title}</h2>

            <p id="dialog-message">{message}</p>

            <div className="dialog-actions">
                <button
                    type="button"
                    onClick={onCancel}
                    autoFocus
                >
                    Cancel
                </button>

                <button
                    type="button"
                    className="danger-button"
                    onClick={onConfirm}
                >
                    Confirm
                </button>
            </div>
        </dialog>
    );
}

export default ConfirmDialog;
