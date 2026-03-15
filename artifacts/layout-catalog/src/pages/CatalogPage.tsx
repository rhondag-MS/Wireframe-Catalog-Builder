import { layoutPages } from "@/data/layouts";
import { ArrowRight, ExternalLink, Layers, Eye } from "lucide-react";
import { Link } from "wouter";

export default function CatalogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-8">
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

      <main className="max-w-6xl mx-auto px-6 py-10">
        {layoutPages.map((page) => (
          <div key={page.id} className="mb-12">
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

            <div className="grid md:grid-cols-2 gap-6">
              {page.versions.map((version) => (
                <Link
                  key={version.id}
                  href={`/preview/${page.id}/${version.id}`}
                  className="group block bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300"
                >
                  <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
                    <div className="text-center z-10">
                      <Eye className="w-8 h-8 text-gray-400 mx-auto mb-2 group-hover:text-primary transition-colors" />
                      <span className="text-sm text-gray-500 group-hover:text-primary transition-colors">Click to preview</span>
                    </div>
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary transition-colors">
                        {version.name}
                      </h3>
                      <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-sm text-gray-500 mb-4">{version.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {version.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full"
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
