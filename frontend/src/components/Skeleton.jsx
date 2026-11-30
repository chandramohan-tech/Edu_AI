export default function Skeleton({ width = "100%", height = "20px", borderRadius = "12px", style = {} }) {
    return (
        <div
            className="skeleton-shimmer"
            style={{
                width,
                height,
                borderRadius,
                backgroundColor: "var(--surface-elevated, rgba(255, 255, 255, 0.4))",
                opacity: 0.8,
                ...style
            }}
        />
    );
}
