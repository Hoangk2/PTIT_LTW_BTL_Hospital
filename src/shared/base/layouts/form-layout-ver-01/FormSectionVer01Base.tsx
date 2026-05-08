export default function FormSectionVer01Base({
  sectionNumber,
  heading,
  totalElements,
  children,
}: {
  sectionNumber: number;
  heading: string;
  totalElements: number | null;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h3
        style={{
          fontSize: 16,
          fontWeight: 600,
          marginBottom: 16,
          paddingBottom: 8,
          borderBottom: "2px solid #1890ff",
        }}
      >
        {sectionNumber}. {heading} {totalElements !== null && `(${totalElements} elements)`}
      </h3>

      {children}
    </div>
  );
}
