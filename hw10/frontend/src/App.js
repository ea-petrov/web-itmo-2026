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
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Post from "./components/Middle/Main/Post/Post";

function App() {

    const [login, setLogin] = useState(null)
    const [authChecked, setAuthChecked] = useState(false)
    const [posts, setPosts] = useState(null)
    const loadPosts = () => {
        return axios.get("/api/posts").then((response) => {
            setPosts(response.data)
        })
    }
    useEffect(() => {
        loadPosts().catch((error) => console.log(error))
    }, []);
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
                        element={<Application posts={posts} loadPosts={loadPosts} setLogin={setLogin} login={login} page={<Index/>}/>}
                    />
                    <Route
                        exact path={'/enter'}
                        element={<Application posts={posts} loadPosts={loadPosts} setLogin={setLogin} login={login} page={<Enter setLogin={setLogin}/>}/>}
                    />
                    <Route
                        path="/register"
                        element={<Application posts={posts} loadPosts={loadPosts} setLogin={setLogin} login={login} page={<Register setLogin={setLogin}/>}/>}
                    />
                    <Route
                        exact path={'/users'}
                        element={authChecked ? (login ? <Application posts={posts} loadPosts={loadPosts} setLogin={setLogin} login={login} page={<User/>}/> : <Navigate to="/enter" replace/>) : ' '}
                    />
                    <Route
                        exact path={'/create_post'}
                        element={<Application setLogin={setLogin} login={login} posts={posts} loadPosts={loadPosts} page={<WritePost/>}/>}
                    />
                    <Route
                        exact path={'/posts/:id'}
                        element={<Application setLogin={setLogin} login={login} posts={posts} loadPosts={loadPosts} page={<Post/>}/>}
                    />
                    <Route
                        exact path={'/404'}
                        element={<Application posts={posts} loadPosts={loadPosts} setLogin={setLogin} login={login} page={<NotFound/>}/>}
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
