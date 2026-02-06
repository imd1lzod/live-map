import { useState } from "react";
import { useLogin } from "../../hooks/useLogin";
import styles from "./Login.module.css";
import { useNavigate } from "react-router";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [device_id, setDeviceId] = useState("");
    const [firebase_token, setFireBaseToken] = useState("");
    const navigate = useNavigate();

    const { mutate } = useLogin();
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        mutate(
            {
                email,
                password,
                device_id,
                firebase_token,
            },
            {
                onSuccess: (res) => {
                    console.log(res["access"]);
                    localStorage.setItem("accessToken", ( res['access']));
                    localStorage.setItem("refreshToken", (res['refresh']));
                    setEmail("");
                    setPassword("");
                    setDeviceId("");
                    setFireBaseToken("");

                    navigate("/");
                },
            },
        );
    };

    return (
        <div>
            <div className={styles["input-container"]}>
                <h3>Login</h3>
                <form
                    action=""
                    onSubmit={handleSubmit}
                    className={styles["input-container"]}
                >
                    <input
                        type="email"
                        className={styles["input"]}
                        placeholder="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="text"
                        className={styles["input"]}
                        placeholder="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <input
                        type="text"
                        className={styles["input"]}
                        placeholder="device-id"
                        value={device_id}
                        onChange={(e) => setDeviceId(e.target.value)}
                    />
                    <input
                        type="text"
                        className={styles["input"]}
                        placeholder="firebase-token"
                        value={firebase_token}
                        onChange={(e) => setFireBaseToken(e.target.value)}
                    />
                    <button type="submit" className={styles["button"]}>
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
