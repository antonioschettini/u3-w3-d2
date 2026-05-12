import "bootstrap/dist/css/bootstrap.min.css";
import Mynavbar from "./component/Mynavbar";
import MyFooter from "./component/Myfooter";
import Home from "./component/Home";
import Details from "./component/Details";
import { BrowserRouter, Routes, Route } from "react-router";

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Mynavbar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/article/:id" element={<Details />} />
          </Routes>
        </main>
        <MyFooter />
      </div>
    </BrowserRouter>
  );
}

export default App;
