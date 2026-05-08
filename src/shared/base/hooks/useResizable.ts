import React from "react";

interface UseResizableOptions {
  defaultWidth: number;
  minWidth: number;
  maxWidth: number;
}

export function useResizable({ defaultWidth, minWidth, maxWidth }: UseResizableOptions) {
  const [width, setWidth] = React.useState(defaultWidth);
  const isResizing = React.useRef(false);

  const handleMouseDown = React.useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      isResizing.current = true;

      const handleMouseMove = (e: MouseEvent) => {
        if (!isResizing.current) return;
        const newWidth = Math.min(maxWidth ?? Infinity, Math.max(minWidth ?? 0, e.clientX));
        setWidth(newWidth);
      };

      const handleMouseUp = () => {
        isResizing.current = false;
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
      };

      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    },
    [minWidth, maxWidth],
  );

  return { width, handleMouseDown };
}
