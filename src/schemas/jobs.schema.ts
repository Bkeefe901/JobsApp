import { FastifySchema } from "fastify";

export const getJobsSchema: FastifySchema = {
  querystring: {
    type: "object",
    properties: {
      title: { type: "string" },
      source: { type: "string" },
      postedAfter: { type: "string", format: "date-time" },

      cursor: {
        type: "string",
        format: "date-time",
        description: "Return jobs created before this timestamp",
      },

      limit: {
        type: "integer",
        minimum: 1,
        maximum: 100,
        default: 20,
      },
    },
    additionalProperties: false,
  },
};
