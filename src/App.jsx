import { useEffect, useState } from "react";
import API from "./api";
import SiswaForm from "./pages/siswa_form";
import SiswaTable from "./pages/siswa_table";

function App() {
  const [siswa, setSiswa] = useState([]);
  const [editingData, setEditingData] = useState(null);

  const loadData = async () => {
    const res = await API.get("/");
    setSiswa(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>CRUD Data Siswa</h1>

      <SiswaForm
        loadData={loadData}
        editingData={editingData}
        setEditingData={setEditingData}
      />

      <SiswaTable
        siswa={siswa}
        loadData={loadData}
        setEditingData={setEditingData}
      />
    </div>
  );
}

export default App;
