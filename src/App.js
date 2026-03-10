import React from "react";
import WelcomeMessage from "./components/WelcomeMessage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";
import ToggleText from "./components/ToggleText";
import LiveInput from "./components/LiveInput";
import FruitList from "./components/FruitList";
import AddFruit from "./components/AddFruit";
import LoginForm from "./components/LoginForm";
import Posts from "./components/Posts";

function App() {
  return (
    <div>
      <Header />
      <WelcomeMessage />
      <Greeting name="Anabia"/>
      <Counter />
      <ToggleText />
      <LiveInput />
      <FruitList />
      <AddFruit />
      <LoginForm />
      <Posts />
      <Footer />
    </div>
  );
}

export default App;