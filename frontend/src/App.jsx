import Login from "./Components/Login";
import {Route,Routes} from 'react-router-dom';
// import Register from "./Components/Register";

function App() {
  return (<>
  <h1>jg</h1>
    <Routes>
      <Route path='/' element={<Login />} />
      {/* <Route path='register' element={<Register />} /> */}
      {/* <Route path='home' element={<Home />} /> */}
    </Routes>
  </>);
}
export default App;