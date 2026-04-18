import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowUpRight, ArrowDownRight, TrendingUp } from "lucide-react";

export function ResumoFinanceiroCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground">
          Resumo financeiro
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Receitas</p>
            <p className="text-2xl font-semibold text-foreground">R$ 48.250</p>
            <div className="flex items-center gap-1 text-xs text-emerald-600">
              <ArrowUpRight className="h-3 w-3" />
              <span>+12,5% vs mês anterior</span>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Despesas</p>
            <p className="text-2xl font-semibold text-foreground">R$ 31.840</p>
            <div className="flex items-center gap-1 text-xs text-destructive">
              <ArrowDownRight className="h-3 w-3" />
              <span>+8,3% vs mês anterior</span>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Saldo</p>
            <p className="text-2xl font-semibold text-foreground">R$ 16.410</p>
            <div className="flex items-center gap-1 text-xs text-emerald-600">
              <TrendingUp className="h-3 w-3" />
              <span>Positivo</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
