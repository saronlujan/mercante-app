import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function EmpresaCard() {
  const details = [
    { label: "Razão social", value: "WithYou Tecnologia LTDA" },
    { label: "CNPJ", value: "12.345.678/0001-90" },
    { label: "Regime", value: "Simples Nacional" },
    { label: "Contas bancárias", value: "3 ativas" },
    { label: "Plano", value: "Profissional" },
    { label: "Usuários", value: "5 de 10" },
    { label: "Desde", value: "Jan 2025" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground">
          Empresa
        </CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="space-y-3">
          {details.map((item) => (
            <div key={item.label} className="flex justify-between text-sm">
              <dt className="text-muted-foreground">{item.label}</dt>
              <dd className="font-medium text-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
