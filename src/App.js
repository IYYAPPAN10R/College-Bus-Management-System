import React from 'react';
import './App.css';
import Header from './Components/Header';
import Content from './Components/Content';
import List from './Components/List';
import Footer from './Components/Footer';
function App() {
  return (
    <div className="App">
      <Header />
      <Content />
      <List />
      <Footer />
    </div>
  );
}

export default App;
