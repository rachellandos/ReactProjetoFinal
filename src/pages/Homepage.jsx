import { useLocation } from "react-router-dom";

export default function Homepage() {

    const location = useLocation();
    const message = location.state?.message;

    return (
        <div>
            <div class="alert theme-success" role="alert">
                {message && <div>{message}</div>}
            </div>

            <h1>Homepage</h1>

        </div>
    );
}