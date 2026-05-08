export default function FlexRowCenterEndCore({
  children,
  gapX,
  gapY,
}: {
  children: React.ReactNode;
  gapX: number;
  gapY: number;
}) {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
        gap: `${gapY ?? 0}px ${gapX ?? 0}px`,
      }}
    >
      {children}
    </div>
  );
}
