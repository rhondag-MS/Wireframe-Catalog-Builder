import { layoutPages } from "@/data/layouts";
import { ArrowRight, ExternalLink, Layers, Eye, Globe } from "lucide-react";
import { Link } from "wouter";

export default function CatalogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Website Layout Catalog</h1>
          </div>
          <p className="text-gray-500 ml-[52px]">
            Browse and compare layout options for each page of your website.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {layoutPages.map((page) => (
          <div key={page.id} className="mb-14">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{page.pageName}</h2>
                <a
                  href={page.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline flex items-center gap-1 mt-1"
                >
                  View original wireframe <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <span className="text-sm text-gray-400">{page.versions.length} versions</span>
            </div>

            <div className={`grid gap-5 ${page.versions.length > 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-3"}`}>
              {page.versions.map((version) => (
                <Link
                  key={version.id}
                  href={`/preview/${page.id}/${version.id}`}
                  className={`group block rounded-xl border overflow-hidden hover:shadow-lg transition-all duration-300 ${
                    version.isIframe
                      ? "bg-gray-900 border-gray-700 hover:border-amber-600/50"
                      : "bg-white border-gray-200 hover:border-primary/30"
                  }`}
                >
                  <div className={`h-40 flex items-center justify-center relative overflow-hidden ${
                    version.isIframe
                      ? "bg-gradient-to-br from-gray-800 to-gray-900"
                      : "bg-gradient-to-br from-gray-100 to-gray-200"
                  }`}>
                    <div className="text-center z-10">
                      {version.isIframe ? (
                        <>
                          <Globe className="w-8 h-8 text-amber-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                          <span className="text-sm text-gray-400 group-hover:text-amber-400 transition-colors">View wireframe</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-8 h-8 text-gray-400 mx-auto mb-2 group-hover:text-primary transition-colors" />
                          <span className="text-sm text-gray-500 group-hover:text-primary transition-colors">Click to preview</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className={`p-5 ${version.isIframe ? "text-white" : ""}`}>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className={`text-base font-semibold transition-colors ${
                        version.isIframe
                          ? "text-white group-hover:text-amber-400"
                          : "text-gray-900 group-hover:text-primary"
                      }`}>
                        {version.name}
                      </h3>
                      <ArrowRight className={`w-4 h-4 group-hover:translate-x-1 transition-all ${
                        version.isIframe ? "text-gray-600 group-hover:text-amber-400" : "text-gray-300 group-hover:text-primary"
                      }`} />
                    </div>
                    <p className={`text-sm mb-3 ${version.isIframe ? "text-gray-400" : "text-gray-500"}`}>
                      {(() => {
                        const match = version.description.match(/^(.+?)\s+(style|layout|design)\s+with\s/i);
                        if (match) {
                          const boldPart = match[1];
                          const rest = version.description.slice(boldPart.length);
                          return <><strong className="font-semibold text-gray-700">{boldPart}</strong>{rest}</>;
                        }
                        return version.description;
                      })()}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {version.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                            version.isIframe
                              ? "bg-gray-800 text-gray-400"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
