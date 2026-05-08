import FlexRowCenterCenterCore from "@shared/core/flex/FlexRowCenterCenterCore";

export default function FlexRowCenterCenterCoreGap16px16pxBase({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FlexRowCenterCenterCore
      gapX={16}
      gapY={16}
    >
      {children}
    </FlexRowCenterCenterCore>
  );
}
