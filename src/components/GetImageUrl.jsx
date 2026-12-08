export const getImageUrl = (imgPath = "") => {
  if (!imgPath) return "";
  if (imgPath.startsWith("http://") || imgPath.startsWith("https://")) {
    return imgPath;
  }
  const baseUrl = (
    process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "http://localhost:5000"
  ).replace(/\/+$/, "");
  const cleanPath = String(imgPath)
    .replace(/^\/+/, "")
    .replace(/^images\/+/, "");
  return `${baseUrl}/images/${cleanPath}`;
};
