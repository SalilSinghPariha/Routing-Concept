import MainLayout from "./layout/mainLayout";
import AppRouter from "./Route/AppRoute";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <MainLayout /> 
      <main className="container flex-grow-1 d-flex flex-coloumn">
        <AppRouter />
      </main>
      <footer 
      className="mt-auto border-top text-muted text-center text-center py-3"
      style={{ width: '100%' }}
      >
        <p className="mb-0">© 2026 RouteOPedia. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

// we have added AppRouter component inside the main section of the App component. 
// and that how we can access the different pages of our application based on the defined routes.