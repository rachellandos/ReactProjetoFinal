
export default function OrdersList({ title, orders = [], fallbackText, onSelectPlace }) {
    return (
        <section className="orders-section">
            <h3>{title}</h3>
            {(!orders || orders.length === 0) && <p className="fallback-text">{fallbackText}</p>}
            {orders && orders.length > 0 && (
                <ul className="orders">
                    {orders.map((order, index) => (
                        <li key={index}>
                            <button onClick={() => onSelectPlace(order, index,)}>
                                <span>{order.name}</span>
                                <span className="price">{Number(order.price).toFixed(2)} €</span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}