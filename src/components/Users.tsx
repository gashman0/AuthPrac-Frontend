import React from 'react';
import { useUsers } from '../network/dashboard/queries';

const Users = () => {

    const {data, isPending, isError} = useUsers();
  return (
    <div>Users</div>
  )
}

export default Users