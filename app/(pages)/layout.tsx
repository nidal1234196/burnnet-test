"use client"

import Navbar from "@/components/client/navbar";
import Footer from "@/components/pages/home/footer";
import { useEffect, useState } from "react";

export default function RootLayout({ children }: { children: any }) {


    return (
        <div className="min-h-screen pt-8 text-gray-900 bg-gray-50">
            <Navbar />
            {children}
            <Footer/>
        </div>
    );
}
