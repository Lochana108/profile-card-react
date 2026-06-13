import ProfileCard from "./Component/ProfileCard";
import "./App.css";


function App() {

  return (

    <div className="app">


      <h1>
        My Profile
      </h1>


      <ProfileCard

        name="Lochana Deshan"

        bio="Software Engineering Student | React Developer"

        photo="/Lochana.jpg"

      />


    </div>

  );

}


export default App;