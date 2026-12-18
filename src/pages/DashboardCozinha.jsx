import { useEffect, useState } from "react";
import "./DashboardCozinha.css";
import { readAllOrders, updateOrderStatus } from "../https";

export default function AllOrders() {
    const [orders, setOrders] = useState([]);
    const [message, setMessage] = useState();

    useEffect(() => {
        async function loadOrders() {
            try {
                const allOrders = await readAllOrders();
                setOrders(allOrders);
            } catch (error) {
                setMessage(error.userMessage);
            }
        }
        loadOrders();
    }, []);

    async function changeStatus(orderId, newStatus) {
        try {
            await updateOrderStatus(orderId, newStatus);
            setOrders((prev) =>
                prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
            );
        } catch (error) {
            setMessage(error.userMessage);
        }
    }
console.log(orders)
    // const notDelivered = orders.filter(order => 
    //     order.status != "delivered")


    return (
        <div className="kitchen">
            <h1 className="kitchen-title">Pedidos</h1>
            {message && <p>{message}</p>}
            {orders.length === 0 && <p className="kitchen-empty">Não há pedidos pendentes</p>}
            <div className="kitchen-grid">
                {orders.map((order) => (
                    <section className="kitchen-card" key={order.id}>
                        <header className="kitchen-card-header">
                            <h3>#{order.id} · {order.name}</h3>
                            <span className={`kitchen-badge status-${order.status.replace(/\s/g, "-")}`}>
                                {order.status}
                            </span>
                        </header>
                        <ul className="kitchen-items">
                            {order.items.map((item, i) => (
                                <li key={i}>{typeof item === "string" ? item : item.name}</li>
                            ))}
                        </ul>
                        <footer className="kitchen-card-footer">
                            {order.status === "pending" && (
                                <button className="kitchen-btn accept" onClick={() => changeStatus(order.id, "in preparation")}>
                                    Aceitar
                                </button>
                            )}
                            {order.status === "in preparation" && (
                                <button className="kitchen-btn done" onClick={() => changeStatus(order.id, "delivered")}>
                                    Entregue
                                </button>
                            )}
                        </footer>
                    </section>
                ))}
            </div>
        </div>
    );
}