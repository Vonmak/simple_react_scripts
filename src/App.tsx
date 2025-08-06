import React from 'react';
import {Search} from "./components/search";
import {LoginForm} from "./components/form";
import {API} from "./components/api";
import {Greeting} from "./components/basic";
import {Counter} from "./components/stateMgmt";
import {ThemeButton, ThemeProvider} from "./components/context";
import {WindowDisplay} from "./components/customeHook";

function App() {
  return (
    <div className="App">
        <Greeting name={"Victor"} age={27} />
        <hr/>
        <Counter />
        <hr/>
        <LoginForm />
        <hr />
        <Search />
        <hr/>
        <API />
        <hr/>
        <ThemeProvider>
            <ThemeButton />
        </ThemeProvider>
        <hr/>
        <WindowDisplay />
    </div>
  );
}

export default App;
