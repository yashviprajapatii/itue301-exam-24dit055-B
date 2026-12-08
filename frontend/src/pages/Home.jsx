
import { useEffect, useState } from "react";
import API from "../api";

function Home() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    API.get("/doctors")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.log(err));
  }, []);

  const searchDoctors = async () => {
    const res = await API.get(`/doctors?search=${search}`);
    setDoctors(res.data);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Welcome to MediSlot</h1>
      <h3>Available Doctors</h3>

      <input
        type="text"
        placeholder="Search doctor or specialization"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={searchDoctors}>Search</button>

      {doctors.map((doctor) => (
        <div key={doctor.id}>
          <h3>{doctor.name}</h3>
          <p>{doctor.specialization}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;
