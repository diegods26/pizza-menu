import "./Footer.css";

export default function Footer() {
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour < closeHour;

  return (
    <footer className="text-center footer">
      {isOpen ? (
        <p>We are open until {closeHour}:00. Come visit us or order online.</p>
      ) : (
        <p>
          We are closed. Come back later between {openHour}:00 and {closeHour}
          :00!
        </p>
      )}
      <p>Copyright 2024 Fast React Pizza Co.</p>
    </footer>
  );
}
