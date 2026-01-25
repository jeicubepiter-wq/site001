export default async function Home() {
  const date = new Date().toLocaleString();

  return (
    <>
      <h1>Hello 001</h1>
      <p>Current server time: {date}</p>
    </>
  );
}
