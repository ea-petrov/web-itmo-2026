import React, {useCallback, useRef, useState} from 'react';
import axios from "axios";
import {useNavigate} from "react-router-dom";

const Register = ({setLogin}) => {
    const loginInputRef = useRef(null);
    const passwordInputRef = useRef(null);
    const [error, setError] = useState(null);
    const router = useNavigate();
    const onRegister = useCallback(() => {
        const login = loginInputRef.current.value;
        const password = passwordInputRef.current.value;

        if (!/^[a-z]{3,16}$/.test(login)) {
            setError('Login need 3 - 16 size and only latin letters')
            return
        }
        if (password.length < 1 || password.length > 60) {
            setError('Password need 1 - 60 characters');
            return;
        }
        axios.post("/api/users", {
            login: login,
            password: password
        }).then((response) => {
            localStorage.setItem("jwt", response.data);
            localStorage.setItem("login", login);
            setLogin(login);
            router("/");
        }).catch((error) => {
            console.log(error);
            setError("some problems with registration: " + error.response.data);
        });
    }, [setLogin, router]);

    return (
        <div className="enter form-box">
            <div className="header">Register</div>
            <div className="body">
                <form onSubmit={event => {
                    event.preventDefault();
                    onRegister();
                }}>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="login">Login</label>
                        </div>
                        <div className="value">
                            <input
                                autoFocus
                                id="login"
                                name="login"
                                ref={loginInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>

                    <div className="field">
                        <div className="name">
                            <label htmlFor="password">Password</label>
                        </div>
                        <div className="value">
                            <input
                                type="password"
                                id="password"
                                name="password"
                                ref={passwordInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>

                    {error
                        ? <div className="error">{error}</div>
                        : null
                    }

                    <div className="button-field">
                        <input type="submit" value="Register"/>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
