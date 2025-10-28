import { MiddlewareHandler } from "hono";
import { verify } from "hono/jwt";

type SignatureAlgorithm = Parameters<typeof verify>[2];

export function jwt(
  { secret, alg }: { secret: string; alg?: SignatureAlgorithm },
): MiddlewareHandler {
  return async (c, next) => {
    const header = c.req.header("Authorization") ||
      c.req.header("sec-websocket-protocol");
    const token = header?.split(" ")[1]!;

    try {
      const payload = await verify(token, secret, alg);
      c.set("jwtPayload", payload);
    } catch (_) {
      return c.body(null, 401);
    }

    await next();
  };
}
