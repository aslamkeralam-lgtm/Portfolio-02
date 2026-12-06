declare const Deno: {
  env: {
    get(name: string): string | undefined;
  };
};

export default async function (
  request: Request,
  context: { next: () => Promise<Response> },
) {
  const siteUser = Deno.env.get("SITE_USER");
  const sitePass = Deno.env.get("SITE_PASS");

  if (!siteUser || !sitePass) {
    return new Response("Auth not configured", {
      status: 500,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const authorization = request.headers.get("Authorization");
  let suppliedUser = "";
  let suppliedPass = "";

  if (authorization) {
    const match = /^Basic\s+(.+)$/i.exec(authorization.trim());

    if (match) {
      try {
        const decoded = atob(match[1]);
        const separatorIndex = decoded.indexOf(":");

        if (separatorIndex >= 0) {
          suppliedUser = decoded.slice(0, separatorIndex);
          suppliedPass = decoded.slice(separatorIndex + 1);
        }
      } catch {
        // Invalid Base64 credentials are treated as unauthorized.
      }
    }
  }

  const userMatches = constantTimeEqual(suppliedUser, siteUser);
  const passMatches = constantTimeEqual(suppliedPass, sitePass);

  if (!userMatches || !passMatches) {
    return new Response(null, {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Private", charset="UTF-8"',
        "Cache-Control": "no-store",
      },
    });
  }

  const response = await context.next();
  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  headers.set("Cache-Control", "private, no-store");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function constantTimeEqual(left: string, right: string): boolean {
  const leftBytes = new TextEncoder().encode(left);
  const rightBytes = new TextEncoder().encode(right);
  const length = Math.max(leftBytes.length, rightBytes.length);
  let difference = leftBytes.length === rightBytes.length ? 0 : 1;

  for (let index = 0; index < length; index++) {
    const leftByte = index < leftBytes.length ? leftBytes[index] : 0;
    const rightByte = index < rightBytes.length ? rightBytes[index] : 0;
    difference |= leftByte ^ rightByte;
  }

  return difference === 0;
}

export const config = { path: "/*" };
