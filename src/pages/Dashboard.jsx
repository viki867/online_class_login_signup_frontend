import axios from 'axios'
import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react'

function Dashboard() {
let [email,setEmail]=useState('');

axios.defaults.withCredentials=true;

useEffect(()=>{
axios.get('http://localhost:5000/dashboard')
.then((res)=>{
console.log(res.data.message);
setEmail(res.data.email)
})
})
  return (
    <div>
    {email}
    Dashboard</div>
  )
}

export default Dashboard