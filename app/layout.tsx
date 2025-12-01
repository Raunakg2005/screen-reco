import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Screen Recorder - Record Your Screen & Camera",
    description: "Professional screen recording tool with camera overlay. Perfect for presentations, tutorials, and pitch videos. Works 100% offline!",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
