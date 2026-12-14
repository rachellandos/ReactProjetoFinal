import './MealsList.css';

export default function MealsList({ title, meals = [], fallbackText, onSelectPlace }) {
    return (
        <section className="meals-section">
            <h3>{title}</h3>
            {(!meals || meals.length === 0) && <p className="fallback-text">{fallbackText}</p>}
            {meals && meals.length > 0 && (
                <ul className="meals">
                    {meals.map((meal, index) => (
                        <li key={index}>
                            <button onClick={() => onSelectPlace(meal, index,)}>
                                <span>{meal.name}</span>
                                <span className="price">{Number(meal.price).toFixed(2)} €</span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}