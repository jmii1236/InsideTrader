"use client"
import React from "react"
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Globe, BarChart3, LayoutDashboard, LifeBuoy, Settings, Wallet, ChevronDown, Building2, Brain } from "lucide-react";
import Link from 'next/link';

export function Nav(){
    const [navClosed, setNavClosed ] = useState(false)
    function CloseNavigation(){
        if (navClosed == false){
            
            setNavClosed(true)
            console.log("Navigation Opened")
        }
        else{
            setNavClosed(false)
            console.log("Navigation Closed")

        }
    }

    return(
        <div className={`transition-all ease-in-out duration-300 ${navClosed ? 'w-20':'w-[280px]'} h-screen`}>
            <div className="flex h-16 items-center gap-2 border-b px-6">
                    <Wallet className={`Logo h-6 w-6 `} onClick={CloseNavigation}/>
            </div>
            <div className={`flex h-16 items-center gap-2 border-b px-6
                transition-all ease-in-out duration-300 ${navClosed ? '-translate-x-full': 'translate-x-0'} overflow-hidden`}>
                <span className="font-bold">InsideTrader</span>
            </div>
            
            <aside className={`border-r bg-background/50 backdrop-blur 
                transition-all ease-in-out duration-300 ${navClosed ? '-translate-x-full' : 'translate-x-0'} overflow-hidden`}>  

                <nav className="space-y-2 px-2">
                    <Button variant="ghost">
                        <Link className="w-full inline-flex items-center gap-2" href="/">
                            <LayoutDashboard className="h-4 w-4"/>
                            Dashboard
                        </Link>
                    </Button>
                    <Button variant="ghost">
                        <Link className="w-full gap-2 inline-flex items-center" href="/analysis">
                            <BarChart3 className="h-4 w-4" />
                            Analysis
                        </Link>

                    </Button>
                    <Button variant="ghost">
                        <Link className="justify-start gap-2 inline-flex items-center" href="/economy">
                            <Globe className="h-4 w-4" />
                            Economy                          
                        </Link>
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-2" >
                        <Link className="w-full justify-start gap-2 inline-flex items-center" href="/sentiment">
                            <Brain />
                            Sentiment
                        </Link>
                    
                    </Button>
                    {/* <Button variant="ghost" className="w-full justify-start gap-2">
                        <Building2 className="h-4 w-4" />
                        Company Research
                    <ChevronDown className="ml-auto h-4 w-4" />
                    </Button> */}
                    <Button variant="ghost">
                        <Link className="justify-start gap-2 inline-flex items-center" href="/company_research">
                            <Globe className="h-4 w-4" />
                            Company Research                          
                        </Link>
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-2">
                        <LifeBuoy className="h-4 w-4" />
                        Support
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-2">
                        <Settings className="h-4 w-4" />
                        Settings
                    </Button>
                </nav>
        </aside>
    </div>
    
    )
}
