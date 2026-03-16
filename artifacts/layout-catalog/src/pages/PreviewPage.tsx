import { useParams, Link } from "wouter";
import { ArrowLeft, ExternalLink, Globe, ArrowRight } from "lucide-react";
import { layoutPages } from "@/data/layouts";

import AspenSignature from "@/layouts/about-amenities/AspenSignature";
import MapleSignature from "@/layouts/about-amenities/MapleSignature";
import MahoganySignature from "@/layouts/about-amenities/MahoganySignature";
import RedwoodSignature from "@/layouts/about-amenities/RedwoodSignature";
import RosewoodSignature from "@/layouts/about-amenities/RosewoodSignature";
import WalnutSignature from "@/layouts/about-amenities/WalnutSignature";
import AspenContactLocation from "@/layouts/contact-location/AspenSignature";
import MapleContactLocation from "@/layouts/contact-location/MapleSignature";
import MahoganyContactLocation from "@/layouts/contact-location/MahoganySignature";
import RedwoodContactLocation from "@/layouts/contact-location/RedwoodSignature";
import RosewoodContactLocation from "@/layouts/contact-location/RosewoodSignature";
import WalnutContactLocation from "@/layouts/contact-location/WalnutSignature";
import AspenOurStory from "@/layouts/our-story/AspenSignature";
import MapleOurStory from "@/layouts/our-story/MapleSignature";
import MahoganyOurStory from "@/layouts/our-story/MahoganySignature";
import RedwoodOurStory from "@/layouts/our-story/RedwoodSignature";
import RosewoodOurStory from "@/layouts/our-story/RosewoodSignature";
import WalnutOurStory from "@/layouts/our-story/WalnutSignature";
import AspenGolf from "@/layouts/golf/AspenSignature";
import MapleGolf from "@/layouts/golf/MapleSignature";
import MahoganyGolf from "@/layouts/golf/MahoganySignature";
import RedwoodGolf from "@/layouts/golf/RedwoodSignature";
import RosewoodGolf from "@/layouts/golf/RosewoodSignature";
import WalnutGolf from "@/layouts/golf/WalnutSignature";
import AspenGolfMemberships from "@/layouts/golf-memberships/AspenSignature";
import AspenGolfPackages from "@/layouts/golf-packages/AspenSignature";
import AspenGolfCourse from "@/layouts/golf-course/AspenSignature";
import MapleGolfCourse from "@/layouts/golf-course/MapleSignature";
import MahoganyGolfCourse from "@/layouts/golf-course/MahoganySignature";
import RedwoodGolfCourse from "@/layouts/golf-course/RedwoodSignature";
import RosewoodGolfCourse from "@/layouts/golf-course/RosewoodSignature";
import WalnutGolfCourse from "@/layouts/golf-course/WalnutSignature";
import MapleHome from "@/layouts/home/MapleSignature";
const layoutComponents: Record<string, Record<string, React.ComponentType>> = {
  "home": { "maple": MapleHome },
  "about-amenities": { "aspen": AspenSignature, "maple": MapleSignature, "mahogany": MahoganySignature, "redwood": RedwoodSignature, "rosewood": RosewoodSignature, "walnut": WalnutSignature },
  "contact-location": { "aspen": AspenContactLocation, "maple": MapleContactLocation, "mahogany": MahoganyContactLocation, "redwood": RedwoodContactLocation, "rosewood": RosewoodContactLocation, "walnut": WalnutContactLocation },
  "our-story": { "aspen": AspenOurStory, "maple": MapleOurStory, "mahogany": MahoganyOurStory, "redwood": RedwoodOurStory, "rosewood": RosewoodOurStory, "walnut": WalnutOurStory },
  "golf": { "aspen": AspenGolf, "maple": MapleGolf, "mahogany": MahoganyGolf, "redwood": RedwoodGolf, "rosewood": RosewoodGolf, "walnut": WalnutGolf },
  "golf-memberships": { "aspen": AspenGolfMemberships },
  "golf-packages": { "aspen": AspenGolfPackages },
  "golf-course": { "aspen": AspenGolfCourse, "maple": MapleGolfCourse, "mahogany": MahoganyGolfCourse, "redwood": RedwoodGolfCourse, "rosewood": RosewoodGolfCourse, "walnut": WalnutGolfCourse },
};

function OriginalWireframePage({ page }: { page: (typeof layoutPages)[number] }) {
  const otherVersions = page.versions.filter((v) => !v.isIframe);

  return (
    <div className="min-h-[calc(100vh-48px)] flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="text-center max-w-xl mx-auto px-6">
        <div className="w-16 h-16 bg-amber-700/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Globe className="w-8 h-8 text-amber-400" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          {page.pageName}
        </h2>
        <p className="text-gray-400 mb-2">Original Wireframe</p>
        <p className="text-gray-500 text-sm mb-8">
          View the original wireframe page from the Maple Hotel template site. Opens in a new browser tab for full interactive access.
        </p>
        <a
          href={page.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white px-8 py-3.5 text-sm font-medium rounded-lg transition-colors mb-8"
        >
          Open Original Wireframe <ExternalLink className="w-4 h-4" />
        </a>
        <div className="border-t border-gray-700/50 pt-8">
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">Compare with recreated versions</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {otherVersions.map((v) => (
              <Link
                key={v.id}
                href={`/preview/${page.id}/${v.id}`}
                className="flex items-center justify-center gap-2 px-6 py-2.5 border border-gray-600 text-gray-300 hover:text-white hover:border-gray-400 rounded-lg text-sm transition-colors"
              >
                {v.name.split(" — ")[1] || v.name} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PreviewPage() {
  const params = useParams<{ pageId: string; versionId: string }>();
  const { pageId, versionId } = params;

  const page = layoutPages.find((p) => p.id === pageId);
  const version = page?.versions.find((v) => v.id === versionId);

  if (!page || !version) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Layout version not found.</p>
          <Link href="/" className="text-primary hover:underline">Back to catalog</Link>
        </div>
      </div>
    );
  }

  const isOriginal = version.isIframe;
  const LayoutComponent = !isOriginal && pageId && versionId ? layoutComponents[pageId]?.[versionId] : undefined;

  if (!isOriginal && !LayoutComponent) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Layout component not found.</p>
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
            <span className="text-sm font-medium flex items-center gap-1.5">
              {isOriginal && <Globe className="w-3.5 h-3.5 text-amber-400" />}
              {version.name}
            </span>
            <span className="text-xs text-gray-400">({page.pageName})</span>
          </div>
          <div className="flex items-center gap-3">
            {otherVersions.map((v) => {
              const label = v.isIframe
                ? "Original"
                : v.name.split(" — ")[1] || v.name;
              return (
                <Link
                  key={v.id}
                  href={`/preview/${pageId}/${v.id}`}
                  className={`text-xs transition px-3 py-1 border rounded-full ${
                    v.isIframe
                      ? "text-amber-400 border-amber-700/50 hover:border-amber-400 hover:text-amber-300"
                      : "text-gray-400 border-gray-700 hover:text-white hover:border-gray-500"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            {!isOriginal && (
              <a
                href={page.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-gray-400 hover:text-white transition flex items-center gap-1"
              >
                New Tab <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="pt-12">
        {isOriginal ? (
          <OriginalWireframePage page={page} />
        ) : (
          LayoutComponent && <LayoutComponent />
        )}
      </div>
    </div>
  );
}
