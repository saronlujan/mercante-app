import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function ContasReceberCard() {
  const contas = [
    { cliente: "Tech Solutions SA", valor: "R$ 8.500,00", vencimento: "22/04/2026", status: "Pendente" },
    { cliente: "Inovação Digital LTDA", valor: "R$ 3.200,00", vencimento: "25/04/2026", status: "Pendente" },
    { cliente: "Comércio Rápido ME", valor: "R$ 1.750,00", vencimento: "18/04/2026", status: "Vencido" },
  ];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-foreground">
          Contas a receber
        </CardTitle>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
          <Plus className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-0">
          {contas.map((conta, i) => (
            <div key={i}>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-foreground">{conta.cliente}</p>
                  <p className="text-xs text-muted-foreground">Vencimento: {conta.vencimento}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-foreground">{conta.valor}</span>
                  <Badge variant={conta.status === "Vencido" ? "destructive" : "secondary"} className="text-xs">
                    {conta.status}
                  </Badge>
                </div>
              </div>
              {i < contas.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
