import { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch(import.meta.env.VITE_BASE_URL);

        if (!response.ok) {
          throw new Error(`HTT[ error! status : ${response.status}`);
        }

        const data = await response.json();
        setUsers(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <p>Lagi loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  console.log(error);
  return (
    <div>
      <h1>Daftar Pengguna</h1>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} | {user.email} | {user.address.street}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
