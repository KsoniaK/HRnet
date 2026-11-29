import React from "react";
import { HashRouter as Router, Routes, Route} from "react-router-dom";
import CreateEmployee from "./pages/CreateEmployee";
import EmployeeList from "./pages/EmployeeList";
import Header from "./layouts/Header";
import "./assets/style/index.css";

// function Test() {
//   return <h1>TEST OK</h1>;
// }

function App() {
  return (
    <Router>
      <Header/>
        <Routes>
          <Route path="/" element={<CreateEmployee />} />
          <Route path="/employees" element={<EmployeeList />} />
        </Routes>
    </Router>
  );
}

export default App;

// function App() {
//   return (
//     <Router basename={import.meta.env.DEV ? "/" : "/HRnet"}>
//       <Routes>
//         <Route path="/" element={<Test />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


