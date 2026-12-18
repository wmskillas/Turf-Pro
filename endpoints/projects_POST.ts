import { z } from "zod";
import { db } from "../helpers/db";
import { getServerUserSession } from "../helpers/getServerUserSession";
import { NotAuthenticatedError } from "../helpers/getSetServerSession";
import type { JsonObject } from "../helpers/schema";

const schema = z.object({ action: z.enum(["save", "delete"]), id: z.string().uuid(), name: z.string().trim().min(1).max(120).optional(), area: z.string().max(80).optional(), size: z.number().int().nonnegative().optional(), projectData: z.record(z.string(), z.unknown()).optional() });

export async function handle(request: Request) {
  try {
    const { user } = await getServerUserSession(request);
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Invalid project request" }, { status: 400 });
    const input = parsed.data;
    if (input.action === "delete") {
      await db.deleteFrom("userProjects").where("id", "=", input.id).where("userId", "=", user.id).execute();
      return Response.json({ success: true });
    }
    if (!input.name || !input.area || input.size === undefined || !input.projectData) return Response.json({ error: "Project details are incomplete" }, { status: 400 });
    await db.insertInto("userProjects").values({ id: input.id, userId: user.id, name: input.name, area: input.area, turfArea: input.size, projectData: input.projectData as JsonObject, updatedAt: new Date() }).onConflict(oc => oc.column("id").doUpdateSet({ name: input.name!, area: input.area!, turfArea: input.size!, projectData: input.projectData as JsonObject, updatedAt: new Date() }).where("userId", "=", user.id)).execute();
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error instanceof NotAuthenticatedError ? "Not authenticated" : "Could not save project" }, { status: error instanceof NotAuthenticatedError ? 401 : 500 });
  }
}