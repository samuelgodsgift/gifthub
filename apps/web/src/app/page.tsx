"use client";

import { trpc } from "../lib/trpc";

export default function Home() {
  const { data, isLoading, error } = trpc.health.useQuery();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data) return <p>No data returned</p>;

  return (
    <main>
      <h1>GiftHub</h1>
      <p>Backend status: {data.status}</p>
      <p>Service: {data.service}</p>
    </main>
  );
}
