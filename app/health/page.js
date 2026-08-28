export default async function Health() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const data = await res.json();
  return (
    <main>
      <h1>Health Check</h1>
      <p>Status: OK</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
