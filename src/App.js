import React from "react";
import Nav from "./components/nav/nav";
import Hero from "./components/hero/hero";
import Categories from "./components/categories/categories";
import Trending from "./components/trending/trending";
import Newsletter from "./components/newsletter/newsletter";
import Footer from "./components/footer/footer";
import './App.css';

function App() {
  return (
    <div className="app">
      <Nav />
      <Hero />
      <Categories />
      <Trending />
      <Newsletter />
      <Footer />
    </div>
  );
}


export default App;
