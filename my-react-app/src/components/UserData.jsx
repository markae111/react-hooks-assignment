import React, { useEffect, useState } from "react";

const UserData = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        const data1 = await response.json();
        setUsers(data1);
        setIsLoading(false);
      } catch (isError) {
        setIsError(true);
        setIsLoading(false);
      }
    }
    fetchUser();
  }, []);

  if (isLoading) {
    return <div>loading..</div>;
  }
  if (isError) {
    return (
      <div style={{ color: "red" }}>Error occured please reload page.</div>
    );
  }

  return (
    <section>
      <ul>
        {users.map((user) => {
          return (
            <li key={user.id}>
              Name: {user.name} <br />
              Email: {user.email} <br />
              City: {user.address.city}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default UserData;
