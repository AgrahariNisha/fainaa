const BROCHURES = [
  { url: "/brochures/faina-grapes.pdf", filename: "faina-grapes.pdf" },
  { url: "/brochures/faina-boiled-corn.pdf", filename: "faina-boiled-corn.pdf" },
];

export async function downloadAllBrochures() {
  for (const file of BROCHURES) {
    try {
      const response = await fetch(file.url);
      if (!response.ok) throw new Error("fetch failed");
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = file.filename;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch {
      const link = document.createElement("a");
      link.href = file.url;
      link.download = file.filename;
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    await new Promise((resolve) => setTimeout(resolve, 600));
  }
}
