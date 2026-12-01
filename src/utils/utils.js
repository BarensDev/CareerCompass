export function searchInTitleAndDescription(searchTerm, analyses) {
  const lowerSearchTerm = searchTerm.toLowerCase();
  if (!lowerSearchTerm) {
    return analyses;
  }
  return analyses.filter((analysis) => {
    const tagsMatch = analysis.tags.some((tag) =>
      tag.label.toLowerCase().includes(lowerSearchTerm),
    );
    const titleMatch = analysis.title.toLowerCase().includes(lowerSearchTerm);
    const descriptionMatch = analysis.description
      .toLowerCase()
      .includes(lowerSearchTerm);
    return titleMatch || descriptionMatch || tagsMatch;
  });
}

export function orderAnalysesByDate(analyses, order) {
  const copyAnalyses = [...analyses]; 
  return copyAnalyses.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return order === "asc" ? dateA - dateB : dateB - dateA;
  });
}

export function formatDate(iso, month = "short") {
  return new Date(iso).toLocaleDateString("en-US", {
    month: month,
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
