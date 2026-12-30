import { z } from "zod";
import { db } from "../helpers/db";
import { getServerUserSession } from "../helpers/getServerUserSession";
import { NotAuthenticatedError } from "../helpers/getSetServerSession";
import type { JsonObject } from "../helpers/schema";
import { projectData } from "../helpers/projectData";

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
    const existing = await db.selectFrom("userProjects").select(["projectData"]).where("id", "=", input.id).where("userId", "=", user.id).executeTakeFirst();
    if (existing && projectData.schemaVersion(existing.projectData) > projectData.currentSchemaVersion) {
      return Response.json({ error: "This project was saved by a newer app version. Open it with that version before saving changes." }, { status: 409 });
    }
    let versionedData;
    try { versionedData = projectData.toVersioned(input.projectData); }
    catch { return Response.json({ error: "This project data version cannot be saved by the current app." }, { status: 409 }); }
    await db.insertInto("userProjects").values({ id: input.id, userId: user.id, name: input.name, area: input.area, turfArea: input.size, projectData: versionedData as unknown as JsonObject, updatedAt: new Date() }).onConflict(oc => oc.column("id").doUpdateSet({ name: input.name!, area: input.area!, turfArea: input.size!, projectData: versionedData as unknown as JsonObject, updatedAt: new Date() }).where("userId", "=", user.id)).execute();
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error instanceof NotAuthenticatedError ? "Not authenticated" : "Could not save project" }, { status: error instanceof NotAuthenticatedError ? 401 : 500 });
  }
}