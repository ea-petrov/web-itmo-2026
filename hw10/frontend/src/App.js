import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import Index from "./components/Middle/Main/Index/Index";
import Register from "./components/Middle/Main/Register/Register";
import React, {useEffect, useState} from "react";
import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom";
import Application from "./Application";
import User from "./components/Middle/Main/User/User";
import NotFound from "./components/Middle/Main/NotFound/NotFound";
import axios from "axios";

function App() {

    const [login, setLogin] = useState(null)
    const [authChecked, setAuthChecked] = useState(false)
    useEffect(() => {
        if (localStorage.getItem("jwt")){
            axios.get("/api/jwt", {
                params: {
                    jwt: localStorage.getItem("jwt")
                }
            }).then((response)=>{
                localStorage.setItem("login", response.data.login);
                setLogin(response.data.login)
            }).catch((error)=>{
                console.log(error)
            }).finally(() => {
                setAuthChecked(true);
            });
        } else {
            setAuthChecked(true)
        }
    }, []);

    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route
                        exact path={'/'}
                        element={<Application setLogin={setLogin} login={login} page={<Index/>}/>}
                    />
                    <Route
                        exact path={'/enter'}
                        element={<Application setLogin={setLogin} login={login} page={<Enter setLogin={setLogin}/>}/>}
                    />
                    <Route
                        path="/register"
                        element={<Application setLogin={setLogin} login={login} page={<Register setLogin={setLogin}/>}/>}
                    />
                    <Route
                        exact path={'/users'}
                        element={authChecked ? (login ? <Application setLogin={setLogin} login={login} page={<User/>}/> : <Navigate to="/enter" replace/>) : ' '}
                    />
                    <Route
                        exact path={'404'}
                        element={<Application setLogin={setLogin} login={login} page={<NotFound/>}/>}
                    />
                    <Route
                        exact path={'*'}
                        element={<Navigate to="/404" replace/>}
                    />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
