interface CaptionSafeAreaProps {
  label?: string;
}

export const CaptionSafeArea = ({ label }: CaptionSafeAreaProps) => {
  return (
    <div
      style={{
        height: "100%",
        borderRadius: 16,
        background: label ? "rgba(0,0,0,0.58)" : "transparent",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#ffffff",
        fontSize: 42,
        fontWeight: 950,
        letterSpacing: 0
      }}
    >
      {label}
    </div>
  );
};
