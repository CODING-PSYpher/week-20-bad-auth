"use client";

import axios from "axios";
import { useRef } from "react";

export default function SignIn() {
  const usernameRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);
  return (
    <div>
      <input ref={usernameRef} type="text" placeholder="username" />
      <input ref={passwordRef} type="password" placeholder="password" />
      <button
        onClick={async () => {
          const username = usernameRef.current?.value;
          const password = passwordRef.current?.value;

          if (!username || !password) {
            alert("Please enter username and password");
            return;
          }

          try {
            const res = await axios.post("/api/signin", { username, password });
            localStorage.setItem("token", res.data.token);
            alert("Signed in successfully!");
          } catch (err) {
            console.error(err);
            alert("Failed to sign in");
          }
        }}
      >
        Sign In
      </button>
    </div>
  );
}
