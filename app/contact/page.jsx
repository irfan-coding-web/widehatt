import Link from "next/link";
import { ArrowLeft, Mail, MessageSquare } from "lucide-react";

export default function ContactPage() {
  // Change this to your actual email
  const myEmail = "support@widehatt.com"; 

  return (
    <div className="bg-white min-h-screen text-black selection:bg-purple-100">
      {/* 1. The Back Button */}
      <nav className="max-w-3xl mx-auto px-6 pt-10">
        <Link href="/" className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#6E38EC]">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-20 text-center">
        {/* 2. The Header */}
        <div className="mb-12">
          <div className="bg-purple-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <MessageSquare className="text-[#6E38EC]" size={32} />
          </div>
          <h1 className="text-4xl font-black mb-4">How can we help?</h1>
          <p className="text-gray-500 text-lg">
            Have a question about a contract score? Or found a bug? <br />
            Our team usually responds within 24 hours.
          </p>
        </div>

        {/* 3. The Email Button (The "mailto" part) */}
        <div className="bg-zinc-50 border border-zinc-100 p-10 rounded-3xl">
          <h2 className="font-bold text-xl mb-6">Send us an email</h2>
          
          {/* This is the magic link */}
          <a 
            href={`mailto:${myEmail}`} 
            className="inline-flex items-center gap-3 bg-[#6E38EC] text-white px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-transform shadow-lg shadow-purple-200"
          >
            <Mail size={20} />
            {myEmail}
          </a>
          
          <p className="mt-6 text-sm text-gray-400">
            Clicking this will open your email app.
          </p>
        </div>
      </main>
    </div>
  );
}