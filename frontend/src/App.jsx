import Header from "./components/Header.jsx";
import TicketsPage from "./pages/TicketsPage.jsx";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <TicketsPage />
      </main>
    </div>
  );
}

export default App;
