import FlexRowCenterBetweenCore from "@shared/core/flex/FlexRowCenterBetweenCore";

export default function FlexRowCenterBetweenGap16px16pxBase({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FlexRowCenterBetweenCore
      gapX={16}
      gapY={16}
    >
      {children}
    </FlexRowCenterBetweenCore>
  );
}
