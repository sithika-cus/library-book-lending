
interface StatusBadgeProps {
    availableCopies: number;
}

function StatusBadge({
    availableCopies
}: StatusBadgeProps) {

    const isAvailable = availableCopies > 0;

    return (
        <span
            className={`status-badge ${
                isAvailable
                    ? "status-available"
                    : "status-unavailable"
            }`}
        >
            {isAvailable ? "Available" : "Out of stock"}
        </span>
    );
}

export default StatusBadge;
