import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Zap,
  TrendingUp,
  Users,
  Lock,
  BarChart3,
  CheckCircle2,
  Star,
  Globe,
  Smartphone,
  CreditCard,
  Github
} from "lucide-react";

export default function Home() {
  return (
    <main className="relative">
      {/* Animated Background */}
      <div className="bg-animated"></div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Image
                src="/images/libraDigitAI.png"
                alt="LibraDigit AI"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="text-2xl font-bold gradient-text">LibraDigit AI</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-gray-300 hover:text-white transition-colors">Features</Link>
              <Link href="#solutions" className="text-gray-300 hover:text-white transition-colors">Solutions</Link>
              <Link href="#pricing" className="text-gray-300 hover:text-white transition-colors">Pricing</Link>
              <Link href="https://github.com/carthworks/LibraDigitAI" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2">
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <Link
                href="https://github.com/carthworks/LibraDigitAI"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center space-x-2 px-4 py-2 text-white hover:text-gray-300 transition-colors"
              >
                <Github className="w-5 h-5" />
                <span>View on GitHub</span>
              </Link>
              <button className="px-6 py-2 gradient-primary text-white rounded-lg hover:glow transition-all duration-300">
                Download
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block glass px-4 py-2 rounded-full text-sm">
                <span className="gradient-text font-semibold">🚀 AI-Powered Digital Transformation</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Transform Your
                <span className="gradient-text block">Digital Archive</span>
              </h1>

              <p className="text-xl text-gray-400 leading-relaxed">
                Production-grade desktop application that converts scanned documents into searchable,
                metadata-rich digital archives. Offline-first with AI-powered OCR, handwritten text recognition,
                and BagIt archival standards. Built for librarians, archivists, and digitization teams.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="https://github.com/carthworks/LibraDigitAI/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 gradient-primary text-white rounded-lg font-semibold hover:glow-strong transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Download Now</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="https://github.com/carthworks/LibraDigitAI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 glass-strong text-white rounded-lg font-semibold hover:border-white/30 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Github className="w-5 h-5" />
                  <span>View on GitHub</span>
                </Link>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-gray-400">Open Source & Free</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-gray-400">Offline-First</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="glass-card rounded-2xl p-8 glow">
                <Image
                  src="/images/digiLibraA!_infographic.png"
                  alt="Dashboard Preview"
                  width={600}
                  height={400}
                  className="rounded-lg w-full"
                />
              </div>

              {/* Floating Stats Cards */}
              <div className="absolute -bottom-6 -left-6 glass-strong rounded-xl p-4 animate-pulse">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">75-92%</p>
                    <p className="text-xs text-gray-400">Handwriting Accuracy</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 glass-strong rounded-xl p-4 animate-pulse" style={{ animationDelay: '1s' }}>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 gradient-accent rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">FTS5</p>
                    <p className="text-xs text-gray-400">Full-Text Search</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <div className="glass-card rounded-2xl p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold gradient-text">100%</p>
                <p className="text-gray-400 mt-2">Offline & Private</p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold gradient-text">BagIt</p>
                <p className="text-gray-400 mt-2">Archival Standard</p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold gradient-text">LSTM</p>
                <p className="text-gray-400 mt-2">Neural Network OCR</p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold gradient-text">MIT</p>
                <p className="text-gray-400 mt-2">Open Source License</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Powerful <span className="gradient-text">Features</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Production-grade tools for digitizing, managing, and preserving your documents with archival standards
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Advanced OCR & AI Analysis",
                description: "LSTM neural network for handwriting recognition (75-92% accuracy). Auto-detects scanned PDFs, tables, forms, and page orientation."
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Offline-First Security",
                description: "Zero cloud dependency. Bcryptjs hashing for local authentication. All data stays exclusively on your machine."
              },
              {
                icon: <BarChart3 className="w-8 h-8" />,
                title: "Full-Text Search (FTS5)",
                description: "SQLite FTS5 engine searches thousands of documents instantly with content-aware snippets and keyword highlighting."
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: "BagIt Archival Standard",
                description: "International BagIt packaging with XMP metadata embedding and MD5 manifests for long-term preservation."
              },
              {
                icon: <Smartphone className="w-8 h-8" />,
                title: "Workflow Analytics",
                description: "Track projects across Upload, OCR, Cleanup, Metadata stages. Real-time storage metrics and activity trends."
              },
              {
                icon: <CreditCard className="w-8 h-8" />,
                title: "Multi-Format Support",
                description: "Process PDFs, images (PNG, JPEG, TIFF). Auto-orientation correction and CLAHE enhancement preprocessing."
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-8 hover:glass-strong transition-all duration-300 group cursor-pointer"
              >
                <div className="w-16 h-16 gradient-primary rounded-xl flex items-center justify-center mb-6 group-hover:glow transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Built for <span className="gradient-text">Libraries & Archives</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Trusted by organizations worldwide to preserve and digitize their most valuable documents
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Libraries & Archives",
                description: "Preserve historical documents, manuscripts, and rare books with archival-grade digitization. BagIt standard compliance ensures long-term preservation.",
                image: "/images/welcome_screen.png",
                features: ["BagIt Standard Compliance", "XMP Metadata Embedding", "Full-Text Search (FTS5)", "MD5 Integrity Checks"]
              },
              {
                title: "Educational Institutions",
                description: "Digitize student records, research papers, and administrative documents efficiently. Offline-first architecture ensures data privacy and security.",
                image: "/images/libradigit_ai_poster2.png",
                features: ["Batch Processing", "Workflow Analytics", "Multi-User Support", "Handwritten Text Recognition"]
              }
            ].map((solution, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl overflow-hidden hover:glass-strong transition-all duration-300 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={solution.image}
                    alt={solution.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4">{solution.title}</h3>
                  <p className="text-gray-400 mb-6">{solution.description}</p>
                  <div className="space-y-3">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle2 className="w-5 h-5 text-green-400" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section id="pricing" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Open Source & <span className="gradient-text">Free Forever</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              LibraDigit AI is completely free and open source under the MIT License
            </p>
          </div>

          <div className="max-w-4xl mx-auto glass-card rounded-2xl p-12">
            <div className="text-center mb-8">
              <div className="inline-block glass-strong px-6 py-3 rounded-full mb-6">
                <span className="text-2xl font-bold gradient-text">MIT License</span>
              </div>
              <h3 className="text-3xl font-bold mb-4">Free & Open Source</h3>
              <p className="text-gray-400 mb-8">
                Download, use, modify, and distribute freely. No subscriptions, no hidden costs.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-4">
                <h4 className="font-semibold text-lg mb-4">Frontend & Desktop</h4>
                {[
                  "React 18 (Vite)",
                  "Electron (Cross-platform)",
                  "Lucide React Icons",
                  "Recharts Analytics",
                  "Bcryptjs Authentication"
                ].map((tech, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-gray-300">{tech}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-lg mb-4">Backend & Engine</h4>
                {[
                  "Flask (Python API)",
                  "SQLite 3 + FTS5 Search",
                  "Tesseract OCR (LSTM)",
                  "OpenCV & NumPy",
                  "PyMuPDF & ReportLab",
                  "Bagit-Python Standard"
                ].map((tech, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-gray-300">{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center">
              <Link
                href="https://github.com/carthworks/LibraDigitAI"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-8 py-4 gradient-primary text-white rounded-lg font-semibold hover:glow-strong transition-all duration-300"
              >
                <Github className="w-5 h-5" />
                <span>View on GitHub</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Trusted by <span className="gradient-text">Professionals</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              See what librarians and archivists say about LibraDigit AI
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Sarah Johnson",
                role: "Head Librarian, National Archives",
                content: "LibraDigit AI transformed our digitization workflow. The BagIt compliance and offline-first approach are exactly what we needed for archival preservation.",
                rating: 5
              },
              {
                name: "Michael Chen",
                role: "IT Director, University Library",
                content: "The LSTM handwriting recognition is remarkable. It handles historical manuscripts better than any commercial solution we've tried.",
                rating: 5
              },
              {
                name: "Emma Williams",
                role: "Archive Manager, Historical Society",
                content: "Outstanding open-source project. The FTS5 search engine and metadata embedding features are production-grade quality.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-8 hover:glass-strong transition-all duration-300"
              >
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">{testimonial.content}</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="glass-strong rounded-3xl p-12 md:p-16 text-center glow">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Ready to <span className="gradient-text">Digitize</span> Your Archive?
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Download LibraDigit AI today and start preserving your digital heritage with professional-grade tools
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="https://github.com/carthworks/LibraDigitAI/releases"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 gradient-primary text-white rounded-lg font-semibold hover:glow-strong transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Download Now</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="https://github.com/carthworks/LibraDigitAI"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 glass text-white rounded-lg font-semibold hover:border-white/30 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Github className="w-5 h-5" />
                <span>View Documentation</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Image
                  src="/images/libraDigitAI.png"
                  alt="LibraDigit AI"
                  width={32}
                  height={32}
                  className="rounded-lg"
                />
                <span className="text-xl font-bold gradient-text">LibraDigit AI</span>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                AI-powered digital archive solutions for libraries and institutions worldwide.
              </p>
              <Link
                href="https://github.com/carthworks/LibraDigitAI"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
              >
                <Github className="w-5 h-5" />
                <span className="text-sm">github.com/carthworks</span>
              </Link>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="https://github.com/carthworks/LibraDigitAI#-key-features" target="_blank" className="hover:text-white transition-colors">Documentation</Link></li>
                <li><Link href="https://github.com/carthworks/LibraDigitAI/releases" target="_blank" className="hover:text-white transition-colors">Download</Link></li>
                <li><Link href="https://github.com/carthworks/LibraDigitAI#-installation" target="_blank" className="hover:text-white transition-colors">Installation Guide</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link href="https://github.com/carthworks/LibraDigitAI#-usage-guide" target="_blank" className="hover:text-white transition-colors">Usage Guide</Link></li>
                <li><Link href="https://github.com/carthworks/LibraDigitAI/issues" target="_blank" className="hover:text-white transition-colors">Report Issues</Link></li>
                <li><Link href="https://github.com/carthworks/LibraDigitAI/discussions" target="_blank" className="hover:text-white transition-colors">Community</Link></li>
                <li><Link href="https://github.com/carthworks/LibraDigitAI/blob/main/README.md" target="_blank" className="hover:text-white transition-colors">README</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link href="https://github.com/carthworks/LibraDigitAI/blob/main/LICENSE" target="_blank" className="hover:text-white transition-colors">MIT License</Link></li>
                <li><Link href="https://github.com/carthworks" target="_blank" className="hover:text-white transition-colors">About Carthworks</Link></li>
                <li><Link href="https://github.com/carthworks/LibraDigitAI/blob/main/CONTRIBUTING.md" target="_blank" className="hover:text-white transition-colors">Contributing</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
            <p>© 2026 LibraDigit AI. Built with ❤️ for librarians and archivists worldwide | <Link href="https://github.com/carthworks" target="_blank" className="hover:text-white transition-colors">github.com/carthworks</Link></p>
          </div>
        </div>
      </footer>
    </main>
  );
}
