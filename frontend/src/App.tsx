import { FormEvent, useState } from "react";

type HealthResponse = {
  ok: boolean;
  service: string;
};

type ImportResponse = {
  imported: boolean;
  username: string;
  summary: {
    rankingTier: string;
    recommendation: string;
  };
};

export default function App() {
  const [username, setUsername] = useState("");
  const [health, setHealth] = useState<string>("Not checked");
  const [result, setResult] = useState<string>("");

  const checkHealth = async () => {
    const response = await fetch("/api/health");
    const data = (await response.json()) as HealthResponse;
    setHealth(`${data.service}: ${data.ok ? "OK" : "DOWN"}`);
  };

  const importProfile = async (event: FormEvent) => {
    event.preventDefault();

    const response = await fetch("/api/import", {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify({ username })
    });

    const data = (await response.json()) as ImportResponse | { error: string };

    if (!response.ok) {
      setResult((data as { error: string }).error);
      return;
    }

    const success = data as ImportResponse;
    setResult(
      `${success.username}: ${success.summary.rankingTier} - ${success.summary.recommendation}`
    );
  };

  return (
    <main className="container">
      <h1>LeetCode Profile Summarizer</h1>
      <button type="button" onClick={checkHealth}>
        Check API Health
      </button>
      <p>{health}</p>

      <form onSubmit={importProfile}>
        <label htmlFor="username">LeetCode Username</label>
        <input
          id="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="e.g. octocat"
          required
        />
        <button type="submit">Import Profile</button>
      </form>

      <p>{result}</p>
    </main>
  );
}
