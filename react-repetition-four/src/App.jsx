// import { Counter } from "./components/Counter";
// import { LoginCard } from "./components/LoginCard";
// import { UserDashboard } from "./components/UserDashboard";
import { SimpleCounter } from "./components/SimpleCounter";

function App() {
  return (
    <div className="mainContainer">
      <h1>React Repetition</h1>
      <h2>useState</h2>
      {/* <Counter />
      <br />
      <LoginCard />
      <UserDashboard isPremium={true} /> */}

      <SimpleCounter />
    </div>
  );
}

export default App;
