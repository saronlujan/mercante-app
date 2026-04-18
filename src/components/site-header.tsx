import { Button } from "@/components/ui/button";
import { Plus, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function SiteHeader() {
  return (
    <div className="flex items-start justify-between">
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-primary text-primary-foreground text-2xl font-bold">
          F
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold text-foreground tracking-tight">
              Financeiro
            </h1>
            <Badge variant="secondary" className="text-xs">
              Abr 2026
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">
            WithYou Tecnologia LTDA · CNPJ 12.345.678/0001-90
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="gap-2 text-sm font-medium h-9 px-4 rounded-lg">
          <Download className="h-3.5 w-3.5" />
          Exportar
        </Button>
        <Button size="sm" className="gap-2 text-sm font-medium h-9 px-4 rounded-lg">
          <Plus className="h-3.5 w-3.5" />
          Novo lançamento
        </Button>
      </div>
    </div>
  );
}
