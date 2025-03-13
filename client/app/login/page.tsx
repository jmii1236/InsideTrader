"use client"
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "lucide-react";

export default function LoginPage(){
    const [UserName, setUserName] = useState("");
    const [Password, setPassword] = useState("");




    return(
        <div className="min-h-screen bg-black text-whites grid justify-items-center">
            <div className="grid lg:grid-cols-[280px_1fr] items-center">
                <Card className="space-y-10 p-10 text-center">
                    <span className="h-6 w-6">InsideTrader</span>
                    
                    <Input  
                        name="Username"
                        placeholder="Username"/>
                    <Input
                        name="Password"
                        placeholder="Password"/>
                    <Button>Submit</Button>
                    <Link>No Account?</Link>
                </Card>
            </div>
        </div>
    )    
}