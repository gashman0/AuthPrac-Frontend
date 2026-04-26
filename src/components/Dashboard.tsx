import React from 'react';
import { useUsers } from '../network/dashboard/queries';

const Dashboard = () => {
    const {data, isPending, isError} = useUsers();
  return (
    <div>Dashboard</div>
  )
}

export default Dashboard