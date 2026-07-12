import { useState, type SyntheticEvent } from "react";
import { useAuth } from "../store/useAuth";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const loginAuth = useAuth((state) => state.login);
  const navigate = useNavigate();
  const [enteredUsername, setEnteredUsername] = useState("");
  const [enteredPassword, setEnteredPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const submitLogin = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (enteredPassword === "admin" && enteredUsername === "admin") {
      loginAuth();
      navigate("/favourites");
    } else {
      setLoginError("Invalid username or password!");
    }
  };
  return (
    <form onSubmit={(e) => submitLogin(e)}>
      <div>
        <label htmlFor="username">Username</label>
        <input
          onChange={(e) => setEnteredUsername(e.target.value)}
          value={enteredUsername}
          type="text"
          placeholder="enter user name"
          id="username"
          name="username"
        />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input
          onChange={(e) => setEnteredPassword(e.target.value)}
          value={enteredPassword}
          type="password"
          placeholder="enter user name"
          id="password"
          name="password"
        />
      </div>
      <button>login</button>
      {loginError && <p>{loginError}</p>}
    </form>
  );
}
