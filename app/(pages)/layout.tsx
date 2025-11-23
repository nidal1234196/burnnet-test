"use client"

export default function RootLayout({ children }: { children: any }) {


    return (
        <div className="min-h-screen pt-8 text-gray-900 bg-gray-50">
            {children}
        </div>
    );
}
