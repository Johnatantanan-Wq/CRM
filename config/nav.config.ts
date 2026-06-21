import {
  BuildingIcon,
  HomeIcon,
  ListTodoIcon,
  type LucideIcon,
  SparklesIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react";

export type NavItem = {
  /** Sufixo do path; combinado com /app/{orgSlug} no consumer. */
  path: string;
  label: string;
  icon: LucideIcon;
  /** Restringe item a roles específicos. Sem isso, todos os membros veem. */
  roles?: Array<"owner" | "admin" | "member">;
};

/**
 * Navegação da sidebar.
 *
 * Pra adicionar uma nova página, adicione um item aqui e crie a rota em
 * app/(app)/app/[orgSlug]/<sua-pasta>/page.tsx.
 */
export const navItems: NavItem[] = [
  { path: "/dashboard", label: "Início", icon: HomeIcon },
  { path: "/tarefas", label: "Tarefas", icon: ListTodoIcon },
  { path: "/ai-demo", label: "Chat IA", icon: SparklesIcon },
  { path: "/settings/members", label: "Membros", icon: UsersIcon },
  {
    path: "/settings/organization",
    label: "Workspace",
    icon: BuildingIcon,
    roles: ["owner", "admin"],
  },
  { path: "/settings/profile", label: "Meu perfil", icon: UserIcon },
];
