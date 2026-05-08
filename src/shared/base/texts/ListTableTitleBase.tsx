export const ListTableTitleBase = ({ children }: { children: string }) => {
  return (
    <h2
      data-mark="⛔ Tiêu đề bảng"
      style={{
        fontSize: 24,
        lineHeight: 1.5,
        fontWeight: 600,
        color: "var(--primary-color)",
      }}
    >
      {children}
    </h2>
  );
};
