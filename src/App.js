import "./App.css";
import Menu from "./components/menu/Menu";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";

export default function App() {
  return (
    <div className="container content">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}
