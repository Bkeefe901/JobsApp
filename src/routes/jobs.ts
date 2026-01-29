import { FastifyInstance } from "fastify";
import { getJobsSchema } from "../schemas/jobs.schema";

export async function jobRoutes(app: FastifyInstance) {
  // GET: all jobs
  app.get("/jobs", { schema: getJobsSchema }, async (req) => {
    const { title, source, postedAfter, cursor, limit } = req.query as {
      title?: string;
      source?: string;
      postedAfter?: string;
      cursor?: string;
      limit: number;
    };

    const jobs = await app.db.job.findMany({
      where: {
        title: title ? { contains: title, mode: "insensitive" } : undefined,

        source: source || undefined,

        createdAt: {
          ...(postedAfter ? { gte: new Date(postedAfter) } : {}),
          ...(cursor ? { lt: new Date(cursor) } : {}),
        },
      },
      orderBy: { createdAt: "desc" },
      take: limit,
    });

    const nextCursor =
      jobs.length === limit
        ? jobs[jobs.length - 1].createdAt.toISOString()
        : null;

    return {
      items: jobs,
      nextCursor,
    };
  });
}
