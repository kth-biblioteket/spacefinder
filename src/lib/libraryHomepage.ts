/** Resolve the logo destination without waiting for remote navigation settings. */
export function libraryHomepage(language: string): string {
  return language === "en"
    ? "https://www.kth.se/en/biblioteket"
    : "https://www.kth.se/biblioteket";
}