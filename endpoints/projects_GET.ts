import { getServerUserSession } from "../helpers/getServerUserSession";
import { db } from "../helpers/db";
import { NotAuthenticatedError } from "../helpers/getSetServerSession";

export async function handle(request: Request) {
  try {
    const { user } = await getServerUserSession(request);
    const rows = await db.selectFrom("userProjects").selectAll().where("userId", "=", user.id).orderBy("updatedAt", "desc").execute();
    return Response.json({ projects: rows.map(row => ({ id: row.id, name: row.name, area: row.area, size: row.turfArea, updatedAt: row.updatedAt, ...((row.projectData || {}) as Record<string, unknown>) })) });
  } catch (error) {
    return Response.json({ error: error instanceof NotAuthenticatedError ? "Not authenticated" : "Could not load projects" }, { status: error instanceof NotAuthenticatedError ? 401 : 500 });
  }
}