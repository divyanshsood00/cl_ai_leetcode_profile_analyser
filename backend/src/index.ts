interface ImportPayload {
  username?: string;
}

const jsonResponse = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "GET,POST,OPTIONS",
      "access-control-allow-headers": "content-type"
    }
  });

export const handleRequest = async (request: Request): Promise<Response> => {
  const { pathname } = new URL(request.url);

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "access-control-allow-origin": "*",
        "access-control-allow-methods": "GET,POST,OPTIONS",
        "access-control-allow-headers": "content-type"
      }
    });
  }

  if (pathname === "/api/health") {
    if (request.method !== "GET") {
      return jsonResponse({ error: "Method Not Allowed" }, 405);
    }

    return jsonResponse({ ok: true, service: "leetcode-profile-summarizer" });
  }

  if (pathname === "/api/import") {
    if (request.method !== "POST") {
      return jsonResponse({ error: "Method Not Allowed" }, 405);
    }

    let payload: ImportPayload;

    try {
      payload = (await request.json()) as ImportPayload;
    } catch {
      return jsonResponse({ error: "Invalid JSON body" }, 400);
    }

    const username = payload.username?.trim();
    if (!username) {
      return jsonResponse({ error: "username is required" }, 400);
    }

    return jsonResponse({
      imported: true,
      username,
      summary: {
        rankingTier: "Demo",
        recommendation: "Add real LeetCode API ingestion in next iteration"
      }
    });
  }

  return jsonResponse({ error: "Not Found" }, 404);
};

export default {
  fetch: handleRequest
};
