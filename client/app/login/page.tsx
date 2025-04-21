"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "lucide-react";

export default function LoginPage(){
    const [UserName, setUserName] = useState("");
    const [Password, setPassword] = useState("");
    const [newUserName, setNewUserName] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [Error, setError] = useState("");

    // change

    // const handleLogin = async (e: React.FormEvent) => {
    //     e.preventDefault();

    //     const response = await fetch("http://localhost:8000/login", {
    //         method: "POST",
    //         headers: {
    //             "Content-Type": "application/json",
    //         },
    //         body: JSON.stringify({ email: UserName, password: Password }),
    //     });

    //     if(response.ok) {
    //         const data = await response.json();
    //         setError("");
    //         /* redirct */
    //     } else {
    //         const data = await response.json();
    //         setError(data.detail || "Login failed");
    //     }
    // };

    const handleLogin = async (e: React.FormEvent) => {
      e.preventDefault();
  
      const response = await fetch("http://localhost:8000/login", {
          method: "POST",
          headers: {
              "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: UserName, password: Password }),
      });
  
      const data = await response.json();
  
      if(response.ok) {
          setError("");
  
          // Save user ID and token in localStorage
          localStorage.setItem("user_id", data.user_id);
          localStorage.setItem("access_token", data.access_token); // optional
  
          // Redirect to dashboard
          window.location.href = "/analysis"; // replace with your route
      } else {
          setError(data.detail || "Login failed");
      }
    };
  
    // const handleCreateAccount = async (e: React.FormEvent) => {
    //     e.preventDefault();
    
    //     /* Handle account creation (POST to /register) */
    //     const response = await fetch("http://localhost:8000/register", {
    //       method: "POST",
    //       headers: {
    //         "Content-Type": "application/json",
    //       },
    //       body: JSON.stringify({ email: newUserName, password: newPassword }),
    //     });
    
    //     if (response.ok) {
    //       const data = await response.json();
    //       setError("Account created successfully");
    //       /* Redirect to login or show success message */
    //     } else {
    //       const data = await response.json();
    //       setError(data.detail || "Account creation failed");
    //     }
    // };

    const handleCreateAccount = async (e: React.FormEvent) => {
      e.preventDefault();
  
      const response = await fetch("http://localhost:8000/register", {
          method: "POST",
          headers: {
              "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: newUserName, password: newPassword }),
      });
  
      const data = await response.json();
  
      if (response.ok) {
          setError("Account created successfully");
  
          // Save user ID if you want
          localStorage.setItem("user_id", data.user_id);
  
          // redirect to dash
          window.location.href = "/analysis";
      } else {
          setError(data.detail || "Account creation failed");
      }
    };
    // end change

    return (
        <div className="min-h-screen bg-black text-whites grid justify-items-center">
          <div className="grid lg:grid-cols-[280px_1fr] items-center">
            <Card className="space-y-10 p-10 text-center">
              <span className="h-6 w-6">InsideTrader</span>
    
              <h2 className="text-xl text-white">Login</h2>
              <Input
                name="Username"
                placeholder="Username"
                value={UserName}
                onChange={(e) => setUserName(e.target.value)} /* Update UserName state */
              />
              <Input
                name="Password"
                placeholder="Password"
                type="password"
                value={Password}
                onChange={(e) => setPassword(e.target.value)} /* Update Password state */
              />
              {Error && <div className="text-red-500">{Error}</div>}
              <Button onClick={handleLogin}>Login</Button>
    
              <h2 className="text-xl text-white mt-8">Create Account</h2>
              <Input
                name="NewUserName"
                placeholder="Enter email"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)} /* Update NewUserName state */
              />
              <Input
                name="NewPassword"
                placeholder="Enter password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)} /* Update NewPassword state */
              />
              <Button onClick={handleCreateAccount}>Create Account</Button>
    
              <Link className="mt-2">Already have an account? Login here</Link>
            </Card>
          </div>
        </div>
      );
    }