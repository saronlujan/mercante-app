"use client";

import { Search, Bell, ChevronDown, Building2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function TopNav() {
  return (
    <header className="border-b border-border bg-background">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-14">
        {/* Left: Logo + Breadcrumbs */}
        <div className="flex items-center gap-4">
          {/* Mercante Logo */}
          <div className="flex items-center gap-2">
            <svg
              className="h-6 w-6 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
            >
              <rect x="3" y="3" width="18" height="18" rx="4" fill="#18181b" />
              <path d="M8 16V8l4 4 4-4v8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-semibold text-foreground tracking-tight hidden sm:block">Mercante</span>
          </div>

          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm">
            <span className="text-border text-xs">/</span>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1.5 hover:bg-accent rounded-md px-1.5 py-1 transition-colors outline-none">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium text-foreground">WithYou Tecnologia</span>
                <ChevronDown className="h-3 w-3 text-muted-foreground" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>WithYou Tecnologia</DropdownMenuItem>
                <DropdownMenuItem>Outra Empresa LTDA</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Gerenciar empresas</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <span className="text-border text-xs">/</span>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1.5 hover:bg-accent rounded-md px-1.5 py-1 transition-colors outline-none">
                <span className="font-medium text-foreground">Financeiro</span>
                <ChevronDown className="h-3 w-3 text-muted-foreground" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>Dashboard</DropdownMenuItem>
                <DropdownMenuItem>Financeiro</DropdownMenuItem>
                <DropdownMenuItem>Vendas</DropdownMenuItem>
                <DropdownMenuItem>Compras</DropdownMenuItem>
                <DropdownMenuItem>Estoque</DropdownMenuItem>
                <DropdownMenuItem>Fiscal</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>

        {/* Right: Search + Actions */}
        <div className="flex items-center gap-5">
          <div className="relative hidden sm:block">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar..."
              className="pl-8 pr-12 h-8 w-52 text-sm bg-muted border-border rounded-lg"
            />
            <kbd className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[11px] text-muted-foreground border border-border rounded px-1.5 py-0.5 bg-background">
              ⌘K
            </kbd>
          </div>

          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground">
            Ajuda
          </a>

          <button className="relative text-muted-foreground hover:text-foreground transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-[10px] font-bold text-white flex items-center justify-center">
              3
            </span>
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger className="outline-none">
              <Avatar className="h-8 w-8 cursor-pointer">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
                  SL
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Meu perfil</DropdownMenuItem>
              <DropdownMenuItem>Configurações</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Sair</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
