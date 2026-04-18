import { TopNav } from "@/components/top-nav";
import { SiteHeader } from "@/components/site-header";
import { SiteTabs } from "@/components/site-tabs";
import { ResumoFinanceiroCard } from "@/components/deployments-card";
import { ContasReceberCard } from "@/components/background-processes-card";
import { ContasPagarCard } from "@/components/scheduled-jobs-card";
import { EmpresaCard } from "@/components/details-card";
import { ConfiguracoesCard } from "@/components/laravel-card";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <TopNav />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <SiteHeader />
        <SiteTabs />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-8">
            <ResumoFinanceiroCard />
            <ContasReceberCard />
            <ContasPagarCard />
          </div>

          {/* Right column */}
          <div className="space-y-8">
            <EmpresaCard />
            <ConfiguracoesCard />
          </div>
        </div>
      </div>
    </div>
  );
}
