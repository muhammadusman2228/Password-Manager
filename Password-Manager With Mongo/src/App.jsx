import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Main from "./components/Main";
import Navbar from "./components/Navbar";
import { Routes,Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <div className="bg-white min-h-screen">
        <Navbar />
        <Main />
         <Footer />
        <Routes>
          
          <Route path="/Contact" element={<Contact/>}/>
        
        </Routes>
       
      </div>
    </>
  );
};
export default App;
