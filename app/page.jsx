import { Button } from "@/components/ui/button";
import { LogIn, Zap, Search, ShieldCheck, FileText } from "lucide-react";
import Image from "next/image";
import { redirect } from "next/navigation";
import { AuthLoginButton } from "@/components/AuthButton";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function Home() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    redirect('/dashboard');
  }

  const features = [
    {
      title: "Results in 30s",
      desc: "Stop waiting for legal feedback. Get a comprehensive risk profile in seconds.",
      icon: <Zap className="text-[#6E38EC]" size={28} />,
    },
    {
      title: "Deep Analysis",
      desc: "We scan the fine print for hidden liabilities, evergreen clauses, and trap terms.",
      icon: <Search className="text-[#6E38EC]" size={28} />,
    },
    {
      title: "Safe Rewrites",
      desc: "Don't just find problems—fix them. Get AI-powered suggestions for fairer terms.",
      icon: <ShieldCheck className="text-[#6E38EC]" size={28} />,
    },
  ];

  return (
    <main className="bg-white overflow-x-hidden">
      <header className="top-0 sticky z-20 bg-white/80 backdrop-blur-md border-b border-gray-200 p-4 md:p-5">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="italic text-xl font-black text-[#6E38EC]">WIDEHATT</div>
          <AuthLoginButton user={user} />
        </div>
      </header>

      <section className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className='px-6 md:px-20 py-12 md:py-20 flex flex-col md:flex-row justify-between items-center gap-10'>
          <div className='gap-7 flex flex-col max-w-2xl text-center md:text-left'>
            <div className='leading-tight'>
              <h1 className='text-[40px] md:text-[64px] font-bold text-black'>
                Know what you’re <br />
                <span className='text-black'>signing </span>
                <span className='text-[#6E38EC]'>instantly.</span>
              </h1>
            </div>
            <p className='text-gray-500 font-medium text-lg md:text-xl leading-relaxed'>
              Paste the clause or upload a contract. Get a plain-English risk score, flagged phrases, and a safe rewrite — under 30s.
            </p>
            <div className="flex justify-center md:justify-start">
               <AuthLoginButton user={user} />
            </div>
          </div>
          <div className='hidden md:block'>
            <Image src='/flaged-removebg-preview.png' width={700} height={700} alt='Detail' className="rounded-2xl shadow-2xl border border-gray-100" />
          </div>
        </div>

        {/* Features Grid */}
        <div className="px-6 md:px-20 py-16 bg-gray-50 rounded-3xl mx-6 md:mx-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-[#6E38EC]/10 w-fit p-3 rounded-xl mb-4">{f.icon}</div>
                <h3 className="text-xl font-bold text-black mb-2">{f.title}</h3>
                <p className="text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Detail Sections (Existing) */}
        <div className='px-6 md:px-20 py-20 flex flex-col-reverse md:flex-row justify-between items-center gap-16'>
          <div className='w-full md:w-1/2'>
            <Image src='/show_detail.png' width={700} height={700} alt='Detail' className="rounded-2xl shadow-2xl border border-gray-100" />
          </div>
          <div className='w-full md:w-1/2 text-center md:text-left'>
            <h2 className='text-[36px] md:text-[48px] font-bold text-black leading-tight mb-6'>We provide clean <br className="hidden md:block"/> clause level analysis</h2>
            <p className='text-gray-500 text-lg'>One hidden clause can delay payments or trap you in unfair terms. Widehatt detects them before they detect you.</p>
          </div>
        </div>

        {/* Final CTA Layer */}
        <div className='px-6 md:px-20 py-24 text-center bg-[#6E38EC] rounded-t-[3rem] text-white mt-10'>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to sign with confidence?</h2>
          <p className="text-purple-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Join professionals using Widehatt to decode complex contracts in under 30 seconds.
          </p>
          <div className="flex justify-center scale-125">
             <AuthLoginButton user={user} />
          </div>
        </div>
      </section>

      {/* Minimalist Footer */}
      <footer className="bg-white border-t border-gray-100 py-10 px-6 md:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="italic text-xl font-black text-[#6E38EC]">WIDEHATT</div>
          <div className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Widehatt AI. All rights reserved.
          </div>
          <div className="flex gap-8 text-sm font-medium text-gray-600">
  <Link href="/privacy" className="hover:text-[#6E38EC]">Privacy</Link>
  <Link href="/terms" className="hover:text-[#6E38EC]">Terms</Link>
  <Link href="/contact" className="hover:text-[#6E38EC]">Contact</Link>
</div>
        </div>
      </footer>
    </main>
  );
}