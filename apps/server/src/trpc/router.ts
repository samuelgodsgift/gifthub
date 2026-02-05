import { initTRPC } from "@trpc/server";
import { z } from "zod";
import { Context } from "./context";

const t = initTRPC.context<Context>().create();

export const appRouter = t.router({
  health: t.procedure.query(() => {
    return { status: "ok", service: "GiftHub API" };
  }),
});

export type AppRouter = typeof appRouter;