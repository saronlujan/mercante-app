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

export function ContasPagarCard() {
  const contas = [
    { fornecedor: "AWS Cloud Services", valor: "R$ 4.320,00", vencimento: "20/04/2026", status: "Pendente" },
    { fornecedor: "Aluguel Escritório", valor: "R$ 6.500,00", vencimento: "01/05/2026", status: "Agendado" },
    { fornecedor: "Folha de pagamento", valor: "R$ 18.900,00", vencimento: "05/05/2026", status: "Agendado" },
  ];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-foreground">
          Contas a pagar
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
                  <p className="text-sm font-medium text-foreground">{conta.fornecedor}</p>
                  <p className="text-xs text-muted-foreground">Vencimento: {conta.vencimento}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-foreground">{conta.valor}</span>
                  <Badge variant="secondary" className="text-xs">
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
