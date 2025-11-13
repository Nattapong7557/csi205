import { useRef } from "react";

import Form from "react-bootstrap/Form";

import { verifyUser } from "../../data/users";
import "./Login.css";

// import { Button } from 'react-bootstrap';

function Login({ setToken, setRole }) {
  const userRef = useRef();
  const passRef = useRef();
  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-box">
          <Form.Label htmlFor="username">Username</Form.Label>
          <Form.Control
            type="text"
            id="username"
            placeholder="user"
            title="type : user"
            ref={userRef}
            //   style={{textAlign: 'center'}}
          />
          <Form.Label htmlFor="password">Password</Form.Label>
          <Form.Control
            type="password"
            id="password"
            placeholder="pass"
            title="type : pass"
            ref={passRef}
            //   style={{textAlign: 'center'}}
          />
          <button
            className="btn btn-success mt-3"
            onClick={() => {
              const user = userRef.current.value.trim();
              const pass = passRef.current.value.trim();
              userRef.current.value = "";
              passRef.current.value = "";
              const userInfo = verifyUser(user, pass);

              if (userInfo === null) {
                alert("Wrong Username or Password");
                userRef.current.focus();
              } else {
                setToken(userInfo.token);
                setRole(userInfo.token);
              }
            }}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
