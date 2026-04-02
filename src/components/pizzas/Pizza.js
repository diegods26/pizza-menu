export default function Pizza(prop) {
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour < closeHour;

  return (
    <main className="card mb-4 m-3" style={{ width: "20rem" }}>
      <img
        src={prop.pizzaObj.photoName}
        className={prop.pizzaObj.soldOut ? "card-img-top sold-out" : "card-img-top"}
        alt={prop.pizzaObj.name}
      />
      <div className="card-body">
        <h2>Pizza {prop.pizzaObj.name}</h2>
        <p>
          <strong>Ingredients:</strong> {prop.pizzaObj.ingredients}
        </p>
        <p>
          {prop.pizzaObj.soldOut ? (
            <span className="text-danger">SOLD OUT</span>
          ) : (
            <>
              <strong>Price:</strong> ${prop.pizzaObj.price}
            </>
          )}
        </p>
        <button
          className="btn btn-primary"
          disabled={prop.pizzaObj.soldOut || !isOpen}
        >
          {prop.pizzaObj.soldOut ? "SOLD OUT" : "ORDER"}
        </button>
      </div>
    </main>
  );
}
