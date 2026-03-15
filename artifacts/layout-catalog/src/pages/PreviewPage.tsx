import { useParams, Link } from "wouter";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { layoutPages } from "@/data/layouts";
import V1Original from "@/layouts/v1-original";
import V2Modern from "@/layouts/v2-modern";

const layoutComponents: Record<string, React.ComponentType> = {
  "v1-original": V1Original,
  "v2-modern": V2Modern,
};

export default function PreviewPage() {
  const params = useParams<{ pageId: string; versionId: string }>();
  const { pageId, versionId } = params;

  const page = layoutPages.find((p) => p.id === pageId);
  const version = page?.versions.find((v) => v.id === versionId);
  const LayoutComponent = layoutComponents[versionId || ""];

  if (!page || !version || !LayoutComponent) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Layout version not found.</p>
          <Link href="/" className="text-primary hover:underline">Back to catalog</Link>
        </div>
      </div>
    );
  }

  const otherVersions = page.versions.filter((v) => v.id !== versionId);

  return (
    <div>
      <div className="fixed top-0 left-0 right-0 z-[100] bg-gray-900/95 backdrop-blur-sm text-white">
        <div className="max-w-7xl mx-auto px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition">
              <ArrowLeft className="w-4 h-4" />
              Catalog
            </Link>
            <span className="text-gray-600">|</span>
            <span className="text-sm font-medium">{version.name}</span>
            <span className="text-xs text-gray-400">({page.pageName})</span>
          </div>
          <div className="flex items-center gap-4">
            {otherVersions.map((v) => (
              <Link
                key={v.id}
                href={`/preview/${pageId}/${v.id}`}
                className="text-xs text-gray-400 hover:text-white transition px-3 py-1 border border-gray-700 rounded-full hover:border-gray-500"
              >
                Switch to {v.name}
              </Link>
            ))}
            <a
              href={page.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-400 hover:text-white transition flex items-center gap-1"
            >
              Original <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      <div className="pt-12">
        <LayoutComponent />
      </div>
    </div>
  );
}
