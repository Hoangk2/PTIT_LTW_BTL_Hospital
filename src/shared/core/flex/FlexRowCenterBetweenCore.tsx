export default function FlexRowCenterBetweenCore({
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
        justifyContent: "space-between",
        alignItems: "center",
        gap: `${gapY ?? 0}px ${gapX ?? 0}px`,
      }}
    >
      {children}
    </div>
  );
}
