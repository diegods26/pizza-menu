import Pizza from "../pizzas/Pizza";
import "./Menu.css";
import pizzaData from "../../data/pizzas.ts";

export default function Menu() {
  return (
    <main className="text-center">
      <h2 className="text-center menu-txt mt-4 mb-4">Our Menu</h2>
      <div className="d-flex flex-wrap justify-content-center align-items-stretch p-4">
        {pizzaData.map((pizza) => (
          <Pizza key={pizza.id} pizzaObj={pizza} />
        ))}
      </div>
    </main>
  );
}
