/* Small helpers safe for client bundles: no article data in here. */
export const CATS: Record<string, string> = {
  "it-infra": "IT Infra", "cloud-solutions": "Cloud Solutions", network: "Network",
  "smart-campus": "Smart Campus", cybersecurity: "Cybersecurity",
};

export const fmtDate = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

