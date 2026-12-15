import React from 'react'
import Details from './Details'
const Movielist = () => {
  return (
    <div>
        <Details name="AOT" year={2026} actor="Dulquer" />
        <Details name="OM" year={2026} actor="Dhanush" />
        <Details name="Ramayana" year={2026} actor="Ranbir" />
    </div>
  )
}
export default Movielist
