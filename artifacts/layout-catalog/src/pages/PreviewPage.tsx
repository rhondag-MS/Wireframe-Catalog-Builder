import { useParams, Link } from "wouter";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { layoutPages } from "@/data/layouts";

import V1Original from "@/layouts/v1-original";
import V2Modern from "@/layouts/v2-modern";
import ContactLocationV1 from "@/layouts/contact-location/V1";
import ContactLocationV2 from "@/layouts/contact-location/V2";
import OurStoryV1 from "@/layouts/our-story/V1";
import OurStoryV2 from "@/layouts/our-story/V2";
import FaqsV1 from "@/layouts/faqs/V1";
import FaqsV2 from "@/layouts/faqs/V2";
import PetFriendlyV1 from "@/layouts/pet-friendly/V1";
import PetFriendlyV2 from "@/layouts/pet-friendly/V2";
import AccessibilityV1 from "@/layouts/accessibility-page/V1";
import AccessibilityV2 from "@/layouts/accessibility-page/V2";
import EmailOffersV1 from "@/layouts/email-offers/V1";
import EmailOffersV2 from "@/layouts/email-offers/V2";
import BusinessTravelV1 from "@/layouts/business-travel/V1";
import BusinessTravelV2 from "@/layouts/business-travel/V2";
import SpaV1 from "@/layouts/spa/V1";
import SpaV2 from "@/layouts/spa/V2";
import GolfV1 from "@/layouts/golf/V1";
import GolfV2 from "@/layouts/golf/V2";

const layoutComponents: Record<string, Record<string, React.ComponentType>> = {
  "about-amenities": { "v1-original": V1Original, "v2-modern": V2Modern },
  "contact-location": { "v1-original": ContactLocationV1, "v2-modern": ContactLocationV2 },
  "our-story": { "v1-original": OurStoryV1, "v2-modern": OurStoryV2 },
  "faqs": { "v1-original": FaqsV1, "v2-modern": FaqsV2 },
  "pet-friendly": { "v1-original": PetFriendlyV1, "v2-modern": PetFriendlyV2 },
  "accessibility": { "v1-original": AccessibilityV1, "v2-modern": AccessibilityV2 },
  "email-offers": { "v1-original": EmailOffersV1, "v2-modern": EmailOffersV2 },
  "business-travel": { "v1-original": BusinessTravelV1, "v2-modern": BusinessTravelV2 },
  "spa": { "v1-original": SpaV1, "v2-modern": SpaV2 },
  "golf": { "v1-original": GolfV1, "v2-modern": GolfV2 },
};

export default function PreviewPage() {
  const params = useParams<{ pageId: string; versionId: string }>();
  const { pageId, versionId } = params;

  const page = layoutPages.find((p) => p.id === pageId);
  const version = page?.versions.find((v) => v.id === versionId);
  const LayoutComponent = pageId && versionId ? layoutComponents[pageId]?.[versionId] : undefined;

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
                Switch to {v.name.split(" — ")[1] || v.name}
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
