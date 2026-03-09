import { handleRequest } from "../src/index";

describe("API routes", () => {
  it("returns health status", async () => {
    const response = await handleRequest(new Request("http://localhost/api/health"));
    const data = (await response.json()) as { ok: boolean; service: string };

    expect(response.status).toBe(200);
    expect(data.ok).toBe(true);
    expect(data.service).toBe("leetcode-profile-summarizer");
  });

  it("imports a username payload", async () => {
    const response = await handleRequest(
      new Request("http://localhost/api/import", {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({ username: "octocat" })
      })
    );

    const data = (await response.json()) as { imported: boolean; username: string };

    expect(response.status).toBe(200);
    expect(data.imported).toBe(true);
    expect(data.username).toBe("octocat");
  });

  it("rejects invalid import payload", async () => {
    const response = await handleRequest(
      new Request("http://localhost/api/import", {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({})
      })
    );

    expect(response.status).toBe(400);
  });
});
