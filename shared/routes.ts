import { z } from "zod";
import { insertLogSchema, insertSettingsSchema, logs, settings } from "./schema";

export const api = {
  logs: {
    list: {
      method: "GET" as const,
      path: "/api/logs",
      responses: {
        200: z.array(z.custom<typeof logs.$inferSelect>()),
      },
    },
    create: {
      method: "POST" as const,
      path: "/api/logs",
      input: insertLogSchema,
      responses: {
        201: z.custom<typeof logs.$inferSelect>(),
      },
    },
    clear: {
      method: "DELETE" as const,
      path: "/api/logs",
      responses: {
        204: z.void(),
      },
    }
  },
  settings: {
    get: {
      method: "GET" as const,
      path: "/api/settings",
      responses: {
        200: z.custom<typeof settings.$inferSelect>(),
      },
    },
    update: {
      method: "PUT" as const,
      path: "/api/settings",
      input: insertSettingsSchema.partial(),
      responses: {
        200: z.custom<typeof settings.$inferSelect>(),
      },
    },
    verifyPayment: {
      method: "POST" as const,
      path: "/api/settings/verify-payment",
      input: z.object({ reference: z.string() }),
      responses: {
        200: z.object({ success: z.boolean() }),
      },
    }
  },
};
