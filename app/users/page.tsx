import React from 'react'

interface User {
    id: number;
    name: string;
    email: string;
}

const UserPage = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {cache: 'no-store'});
  const users: User[] = await res.json();

  return (
    <div>
        <h1>Users</h1>
        {/* <p>{new Date().toLocaleTimeString()}</p> */}
        <table className='table table-bordered'>
          <thead>
            <th>Name</th>
            <th>Email</th>
          </thead>
          <tbody>
            {users.map(user => <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              </tr>)}
          </tbody>
        </table>
        {/* <ul>
            {users.map(user => <li key={user.id}>{user.name}</li>)}
        </ul> */}
    </div>
  )
}

export default UserPage