import React, {useEffect, useState} from 'react';
import axios from "axios";

const User = () => {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios.get("/api/users")
            .then((response) => {setUsers(response.data);})
            .catch((error) => {
                console.log(error);
            });
    }, []);
    return (
        <div className="users datatable">
            <div className="caption">Users</div>
            <table>
                <thead>
                <tr>
                    <th>Id</th>
                    <th>Login</th>
                    <th>Creation Time</th>
                </tr>
                </thead>
                <tbody>
                {users.map((user) =>
                    <tr key={user.id}>
                        <td className="id">{user.id}</td>
                        <td className="login">{user.login}</td>
                        <td className="creation time">{user.creationTime}</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
};

export default User;