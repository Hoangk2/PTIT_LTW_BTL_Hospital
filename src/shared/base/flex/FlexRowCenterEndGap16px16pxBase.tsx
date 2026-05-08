import FlexRowCenterEndCore from "@shared/core/flex/FlexRowCenterEndCore";

export default function FlexRowCenterEndGap16px16pxBase({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FlexRowCenterEndCore
      gapX={16}
      gapY={16}
    >
      {children}
    </FlexRowCenterEndCore>
  );
}
