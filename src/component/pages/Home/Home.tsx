import { useAuth } from "../../../hooks/useAuth";

export default function Home() {
  const { logout } = useAuth();

  return (
    <div style={{ padding: 20 }}>
      <h1>Home Page</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
