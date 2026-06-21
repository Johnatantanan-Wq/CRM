"use server";

import { revalidatePath } from "next/cache";
import { requireOrgMember, requireOrgRole } from "@/lib/auth/guards";
import { logError } from "@/lib/logger";
import { createClient } from "@/lib/supabase/server";
import type { TablesUpdate } from "@/types/supabase";
import {
  type CreateTaskInput,
  createTaskSchema,
  type DeleteTaskInput,
  deleteTaskSchema,
  type UpdateTaskInput,
  updateTaskSchema,
} from "./schemas";

type ActionResult<T = void> = { ok: true; data?: T } | { ok: false; error: string };

export async function createTaskAction(
  input: CreateTaskInput,
): Promise<ActionResult<{ id: string }>> {
  const parsed = createTaskSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos" };
  }

  const { user, org } = await requireOrgMember({ orgSlug: parsed.data.orgSlug });
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("tasks")
    .insert({
      organization_id: org.id,
      title: parsed.data.title,
      description: parsed.data.description ?? null,
      priority: parsed.data.priority,
      due_date: parsed.data.dueDate ?? null,
      created_by: user.id,
    })
    .select("id")
    .single();

  if (error || !data) {
    logError("tasks.create", error);
    return { ok: false, error: "Erro ao criar tarefa. Tente novamente." };
  }

  revalidatePath(`/app/${parsed.data.orgSlug}/tarefas`);
  return { ok: true, data: { id: data.id } };
}

export async function updateTaskAction(input: UpdateTaskInput): Promise<ActionResult> {
  const parsed = updateTaskSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos" };
  }

  const { org } = await requireOrgMember({ orgSlug: parsed.data.orgSlug });
  const supabase = await createClient();

  const patch: TablesUpdate<"tasks"> = {};
  if (parsed.data.title !== undefined) patch.title = parsed.data.title;
  if (parsed.data.description !== undefined) patch.description = parsed.data.description;
  if (parsed.data.status !== undefined) patch.status = parsed.data.status;
  if (parsed.data.priority !== undefined) patch.priority = parsed.data.priority;
  if (parsed.data.dueDate !== undefined) patch.due_date = parsed.data.dueDate;

  const { error } = await supabase
    .from("tasks")
    .update(patch)
    .eq("id", parsed.data.id)
    .eq("organization_id", org.id);

  if (error) {
    logError("tasks.update", error);
    return { ok: false, error: "Erro ao atualizar tarefa. Tente novamente." };
  }

  revalidatePath(`/app/${parsed.data.orgSlug}/tarefas`);
  revalidatePath(`/app/${parsed.data.orgSlug}/tarefas/${parsed.data.id}`);
  return { ok: true };
}

export async function deleteTaskAction(input: DeleteTaskInput): Promise<ActionResult> {
  const parsed = deleteTaskSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Dados inválidos" };
  }

  const { org } = await requireOrgRole({
    orgSlug: parsed.data.orgSlug,
    roles: ["owner", "admin"],
  });
  const supabase = await createClient();

  const { error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", parsed.data.id)
    .eq("organization_id", org.id);

  if (error) {
    logError("tasks.delete", error);
    return { ok: false, error: "Erro ao excluir tarefa. Tente novamente." };
  }

  revalidatePath(`/app/${parsed.data.orgSlug}/tarefas`);
  return { ok: true };
}
