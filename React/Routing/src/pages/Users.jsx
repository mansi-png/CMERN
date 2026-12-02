import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Users() {
    return (
        <div>
            <h1>Users Page</h1>
            <NavLink to="/users/1">User 1</NavLink>
            <br />
            <NavLink to="/users/2">User 2</NavLink>
            <br />
            <NavLink to="/users/3">User 3</NavLink>
            <br />
            <NavLink to="/users/4">User 4</NavLink>
            <br />
             <NavLink to="/users/5">User 5</NavLink>
            <br />
             <NavLink to="/users/6">User 6</NavLink>
            <br />
             <NavLink to="/users/7">User 7</NavLink>
            <br />
        </div>
    );
       
}
   
    
