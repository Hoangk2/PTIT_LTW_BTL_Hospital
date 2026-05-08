/**
 * Chuyển đổi fontSize (rem, em, px) sang px
 */
export function convertFontSizeToPx(fontSize: string): number {
  const fs = fontSize || "";
  let basePxValue = 16;
  let pxValue = 16;

  if (typeof window !== "undefined") {
    const rootFontSize = window
      .getComputedStyle(document.documentElement)
      .getPropertyValue("font-size");
    basePxValue = parseFloat(rootFontSize) || 16;
  }

  if (fs.endsWith("rem") || fs.endsWith("em")) {
    pxValue = parseFloat(fs) * basePxValue;
  } else if (fs.endsWith("px")) {
    pxValue = parseFloat(fs);
  } else if (!isNaN(Number(fs)) && fs.trim() !== "") {
    pxValue = Number(fs);
  }

  return pxValue;
}
