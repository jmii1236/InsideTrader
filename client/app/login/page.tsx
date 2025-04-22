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

    const handleLogin = async (e: React.FormEvent) => {
      e.preventDefault();
  
      try {
        const response = await fetch("http://localhost:8000/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: UserName, password: Password }),
        });
      
        const data = await response.json();
    
        if (response.ok) {
          setError("");
          
          // Store the complete token with 'Bearer ' prefix
          const token = data.access_token;
          localStorage.setItem("access_token", token);
          localStorage.setItem("user_id", data.user_id);
          localStorage.setItem("refresh_token", data.refresh_token);
    
          console.log("Stored token:", token);
          
          window.location.href = "/analysis";
        } else {
          setError(data.detail || "Login failed");
        }
      } catch (error) {
        console.error("Login error:", error);
        setError("An error occurred during login");
      }
    };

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