import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import AllOrders from "./DashboardCozinha";

export default function HomepageBO() {

    const location = useLocation();
    const [message, setMessage] = useState(location.state?.message);

    useEffect(() => {
        if (!message) return;

        const timer = setTimeout(() => {
            setMessage(null);
        }, 3000);

        return () => clearTimeout(timer);

    }, [message]);

    return (
        <div>

            {message && <div className="alert theme-success" role="alert">{message}</div>}
            <h1>Homepage BackOffice</h1>
            <AllOrders/>
        </div>
    );
}