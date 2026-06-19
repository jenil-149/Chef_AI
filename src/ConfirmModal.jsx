export default function ConfirmModal({
    isOpen,
    pendingIngredient,
    onConfirm,
    onCancel,
}) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>Clear current recipe?</h3>
                
                <p>
                    Adding <strong>"{pendingIngredient}"</strong> will mismatch the currently generated recipe. Would you like to clear the recipe and add it?
                </p>

                <div className="modal-actions">
                    <button
                        className="confirm-btn"
                        onClick={onConfirm}
                    >
                        Yes, clear and add
                    </button>

                    <button
                        className="cancel-btn"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}
