"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export function SiteTabs() {
  return (
    <Tabs defaultValue="resumo" className="mt-6">
      <TabsList variant="line" className="w-full justify-start border-b border-border rounded-none bg-transparent p-0 h-auto">
        <TabsTrigger value="resumo" className="rounded-none px-0 pb-3 pt-0 text-sm data-[state=active]:shadow-none">
          Resumo
        </TabsTrigger>
        <TabsTrigger value="contas-receber" className="rounded-none px-0 pb-3 pt-0 text-sm data-[state=active]:shadow-none">
          Contas a receber
        </TabsTrigger>
        <TabsTrigger value="contas-pagar" className="rounded-none px-0 pb-3 pt-0 text-sm data-[state=active]:shadow-none">
          Contas a pagar
        </TabsTrigger>
        <TabsTrigger value="fluxo-caixa" className="rounded-none px-0 pb-3 pt-0 text-sm data-[state=active]:shadow-none">
          Fluxo de caixa
        </TabsTrigger>
        <TabsTrigger value="conciliacao" className="rounded-none px-0 pb-3 pt-0 text-sm data-[state=active]:shadow-none">
          Conciliação
        </TabsTrigger>
        <TabsTrigger value="relatorios" className="rounded-none px-0 pb-3 pt-0 text-sm data-[state=active]:shadow-none">
          Relatórios
        </TabsTrigger>
        <TabsTrigger value="configuracoes" className="rounded-none px-0 pb-3 pt-0 text-sm data-[state=active]:shadow-none">
          Configurações
        </TabsTrigger>
      </TabsList>
      <TabsContent value="resumo" />
      <TabsContent value="contas-receber" />
      <TabsContent value="contas-pagar" />
      <TabsContent value="fluxo-caixa" />
      <TabsContent value="conciliacao" />
      <TabsContent value="relatorios" />
      <TabsContent value="configuracoes" />
    </Tabs>
  );
}
