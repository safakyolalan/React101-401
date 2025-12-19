
import Footer from "./components/Footer";
import Container from "./Container";
import { LangContextProvider } from "./contexts/LangContext";
import { ThemeContextProvider } from "./contexts/ThemeContext";
import "./styles.css";
const App= ()=> (
      <div className="App">
      <LangContextProvider>
      <ThemeContextProvider >
       <Container/>
      </ThemeContextProvider>
      </LangContextProvider>
    </div>
)

export default App;
