"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

export function ConfiguracoesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground">
          Configurações rápidas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">Notificações de vencimento</span>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">Cobranças automáticas</span>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">Conciliação bancária</span>
            <Switch defaultChecked />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
