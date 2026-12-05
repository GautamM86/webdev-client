"use client";
import { useState } from "react";
import * as client from "./client";
export default function Connection() {
  const [status, setStatus] = useState<client.LabStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const readStatus = async () => {
    setError(null);
    try {
      setStatus(await client.fetchStatus());
    } catch {
      setStatus(null);
      setError("Could not reach the server.");
    }
  };
  return (
    <div id="wd-lab6-connection" className="mb-6">
      <h3>MongoDB connection</h3>
      <p>
        Students set <code>DATABASE_CONNECTION_STRING</code> on Express. This demo
        checks the server&apos;s database connection status.
      </p>
      <button
        type="button"
        id="wd-lab6-read-status"
        onClick={readStatus}
        className="mb-2 rounded bg-blue-600 px-3 py-1.5 text-white"
      >
        Read connection status
      </button>
      {!status && !error && <p>Click to read the connection status.</p>}
      {error && <p className="text-red-700">{error}</p>}
      {status && (
        <ul id="wd-lab6-status">
          <li>MongoDB connected: {status.mongo ? "yes" : "no"}</li>
          <li>Database: {status.database ?? "none"}</li>
          <li>Connection string: {status.connectionString}</li>
          {status.note && <li>{status.note}</li>}
        </ul>
      )}
      <a id="wd-lab6-status-link" href={`${client.LAB6_API}/status`}>
        Open the status route
      </a>
    </div>
  );
}