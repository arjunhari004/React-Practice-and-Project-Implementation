import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export const Dashboard = () => {
  return (
    <div className='dashboard'>
      <div className='sidebar'>
        <b><p className='sidebar-title'>Dashboard</p></b>

        <Link className='sidebar-link' to="Profile">Profile</Link>
        <Link className='sidebar-link' to="Order">Orders</Link>
        <Link className='sidebar-link' to="Settings">Settings</Link>
      </div>

      <div className='outlet'>
        <Outlet />
      </div>
    </div>
  )
}

export default Dashboard