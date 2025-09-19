import './App.css';
import { useEffect, useState } from 'react';
import User from './components/index';

const Cards = () => {

  const [userList, setUser] = useState([])

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUser(data)
      })
      .catch((err) => {
        console.error("Error fetching users:", err);

      });
  }, []);

  return (
    <>
    
    <h1>User Profiles</h1>
    <ul>
      
      {userList.map((user) => (
        <User key={user.id} user={user} />
      ))}

    </ul>
    </>
  )

}

export default Cards;
