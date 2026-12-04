import { execFileSync } from "node:child_process";

// Use the Python standard library to reject malformed XML before counting URLs.
export function sitemapUrlsFrom(xml) {
  const parser = `
import json, sys, xml.etree.ElementTree as ET
root = ET.fromstring(sys.stdin.buffer.read())
ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
if root.tag != ns + "urlset":
    raise ValueError("Expected a sitemap urlset")
urls = []
for entry in root:
    locations = entry.findall(ns + "loc")
    if entry.tag != ns + "url" or len(locations) != 1 or not locations[0].text:
        raise ValueError("Each sitemap entry must contain one URL")
    urls.append(locations[0].text.strip())
print(json.dumps(urls))
`;
  const python = process.platform === "win32" ? "python" : "python3";
  return JSON.parse(execFileSync(python, ["-c", parser], { input: xml, encoding: "utf8" }));
}
