import FlexRowCenterEndCore from "@shared/core/flex/FlexRowCenterEndCore";

export default function FlexRowCenterEndGap20px20pxBase({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FlexRowCenterEndCore
      gapX={20}
      gapY={20}
    >
      {children}
    </FlexRowCenterEndCore>
  );
}
