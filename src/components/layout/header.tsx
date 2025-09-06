

"use client"

import { useEffect, useState } from "react";
import HeaderClient from "./header-client";

export default function Header() {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    return <>{isClient && <HeaderClient />}</>;
}
