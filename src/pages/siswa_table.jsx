import API from "../api";

export default function SiswaTable({ siswa, loadData, setEditingData }) {
  const deleteData = async (kode_siswa) => {
    if (!confirm("Hapus data ini?")) return;

    await API.delete(`/${kode_siswa}`);
    loadData();
  };

  return (
    <div>
      <h2>Daftar Siswa</h2>
      <table border="1" cellPadding="10">  
        <thead>
          <tr>
            <th>Kode</th>
            <th>Nama</th>
            <th>Alamat</th>
            <th>Tgl Lahir</th>
            <th>Jurusan</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {siswa.map((s) => (
            <tr key={s.kode_siswa}>
              <td>{s.kode_siswa}</td>
              <td>{s.nama_siswa}</td>
              <td>{s.alamat_siswa}</td>
              <td>{s.tgl_lahir_siswa?.slice(0, 10)}</td>
              <td>{s.jurusan_siswa}</td>

              <td>
                <button onClick={() => setEditingData(s)}>Edit</button>
                <button
                  onClick={() => deleteData(s.kode_siswa)}
                  style={{ marginLeft: "10px" }}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}

          {siswa.length === 0 && (
            <tr>
              <td colSpan="6" align="center">
                Tidak ada data
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
