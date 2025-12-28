import Link from "next/link";
import { ArrowLeft, ShieldCheck, Lock, EyeOff } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="bg-white min-h-screen text-zinc-900 selection:bg-purple-100">
      {/* Minimal Nav */}
      <nav className="max-w-4xl mx-auto px-6 pt-10">
        <Link href="/" className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#6E38EC] transition-colors">
          <ArrowLeft size={16} /> Back
        </Link>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-16 lg:py-24">
        <header className="mb-16 border-b border-gray-100 pb-12">
          <h1 className="text-5xl font-black tracking-tight mb-4">Privacy Policy</h1>
          <p className="text-gray-500 text-lg">
            Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </header>

        <div className="space-y-12">
          {/* High-Level Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100">
              <Lock className="text-[#6E38EC] mb-3" size={24} />
              <h3 className="font-bold mb-1">Secure Storage</h3>
              <p className="text-xs text-gray-500">Your contracts are encrypted and private to your account.</p>
            </div>
            <div className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100">
              <EyeOff className="text-[#6E38EC] mb-3" size={24} />
              <h3 className="font-bold mb-1">No Data Selling</h3>
              <p className="text-xs text-gray-500">We never sell your legal documents or personal info.</p>
            </div>
            <div className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100">
              <ShieldCheck className="text-[#6E38EC] mb-3" size={24} />
              <h3 className="font-bold mb-1">AI Privacy</h3>
              <p className="text-xs text-gray-500">Data is not used to train global AI models.</p>
            </div>
          </div>

          {/* Detailed Sections */}
          <article className="prose prose-zinc prose-lg max-w-none">
            
            <section>
              <h2 className="text-2xl font-bold text-black">1. Information We Collect</h2>
              <p>
                To provide our clause-level analysis and scoring system, we collect:
              </p>
              <ul>
                <li><strong>Identity Data:</strong> Your email and name via Google Authentication.</li>
                <li><strong>Contract Data:</strong> Any text or files you upload for risk assessment.</li>
                <li><strong>Analytics:</strong> Basic usage data to improve our analysis engine.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">2. Clause Analysis & AI</h2>
              <p>
                Widehatt uses advanced AI models to generate risk scores out of 10 and fair-term recommendations. 
                Your contract text is sent to our processing partners (such as OpenAI or Anthropic) via 
                secure APIs. These partners are contractually obligated <strong>not</strong> to use your data 
                to train their public models.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">3. Data Retention & Dashboard</h2>
              <p>
                We store your analyzed contracts in your private dashboard so you can review your scores and 
                recommendations later. Your data is strictly "User-Access Only"—no other users or 
                Widehatt staff can view your uploaded documents without your explicit permission.
              </p>
            </section>

            

          </article>

          {/* Minimal Footer Contact */}
          <div className="mt-20 pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400 text-sm">© 2025 Widehatt AI</p>
            <a href="mailto:support@widehatt.com" className="text-sm font-bold text-[#6E38EC] hover:underline">
              support@widehatt.com
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}