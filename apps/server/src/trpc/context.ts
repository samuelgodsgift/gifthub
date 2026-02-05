import { inferAsyncReturnType } from '@trpc/server';
import { Request, Response } from "express";

export const createContext = ({
  req,
  res,
}: {
  req: Request;
  res: Response;
}) => {
  return {
    req, 
    res,
  };
};

export type Context = inferAsyncReturnType<typeof createContext>;