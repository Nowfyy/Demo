import Navbar from "./components/Navbar";
import StudentCard from "./components/StudentCard";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <StudentCard
        name="Rahul"
        dept="CSE"
        cgpa="8.9"
      />

      <StudentCard
        name="Priya"
        dept="ECE"
        cgpa="9.2"
      />

      <Footer />
    </>
  );
}

export default App;