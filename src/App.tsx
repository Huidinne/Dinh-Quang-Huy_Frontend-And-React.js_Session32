import ListUser from "./views/ListUser";
import Profile from "./views/Profile";
import Counter from "./views/Counter";
import RandomNumber from "./views/RandomNumber";
import ChangeState from "./views/ChangeState";
import ToggleTheme from "./views/ToggleTheme";
function App() {
  return (
    <div>
      <ListUser />
      <Profile />
      <Counter />
      <RandomNumber />
      <ToggleTheme />
      <ChangeState />
    </div>
  );
}

export default App;
