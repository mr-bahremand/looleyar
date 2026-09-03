import type { PayloadRequest } from "payload";

type AccessFn = (args: { req: PayloadRequest }) => boolean | Promise<boolean>;

export const anyone: AccessFn = () => true;

export const authenticated: AccessFn = ({ req }) => Boolean(req.user);

export const isAdmin: AccessFn = ({ req }) =>
  Boolean(req.user && req.user.collection === "users");