import { useEffect, useState } from "react";
import API from "../api";

function formatDateForInput(value) {
  if (!value) return "";

  if (typeof value === "string") {
    return value.slice(0, 10);
  }

  if (value instanceof Date) {
    const y = value.getUTCFullYear();
    const m = String(value.getUTCMonth() + 1).padStart(2, "0");
    const d = String(value.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  return "";
}

export default function SiswaForm({ loadData, editingData, setEditingData }) {
  const [form, setForm] = useState({
    kode_siswa: "",
    nama_siswa: "",
    alamat_siswa: "",
    tgl_lahir_siswa: "",
    jurusan_siswa: "",
  });

  useEffect(() => {
    if (editingData) {
      setForm({
        kode_siswa: editingData.kode_siswa || "",
        nama_siswa: editingData.nama_siswa || "",
        alamat_siswa: editingData.alamat_siswa || "",
        tgl_lahir_siswa: formatDateForInput(editingData.tgl_lahir_siswa),
        jurusan_siswa: editingData.jurusan_siswa || "",
      });
    }
  }, [editingData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      kode_siswa: form.kode_siswa,
      nama_siswa: form.nama_siswa,
      alamat_siswa: form.alamat_siswa,
      tgl_lahir_siswa:
        form.tgl_lahir_siswa ||
        (editingData ? formatDateForInput(editingData.tgl_lahir_siswa) : ""),
      jurusan_siswa: form.jurusan_siswa,
    };

    try {
      if (editingData) {
        await API.put(`/${editingData.kode_siswa}`, payload);
        setEditingData(null);
      } else {
        await API.post("/", payload);
      }

      setForm({
        kode_siswa: "",
        nama_siswa: "",
        alamat_siswa: "",
        tgl_lahir_siswa: "",
        jurusan_siswa: "",
      });

      await loadData();
    } catch (err) {
      console.error(err);
      alert("Error saving data");
    }
  };

  return (
    <div style={{ marginBottom: "30px" }}>
      <h2>{editingData ? "Edit Data Siswa" : "Tambah Data Siswa"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="kode_siswa"
          placeholder="Kode Siswa"
          value={form.kode_siswa}
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          name="nama_siswa"
          placeholder="Nama Siswa"
          value={form.nama_siswa}
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          name="alamat_siswa"
          placeholder="Alamat"
          value={form.alamat_siswa}
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          type="date"
          name="tgl_lahir_siswa"
          value={form.tgl_lahir_siswa}
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          name="jurusan_siswa"
          placeholder="Jurusan"
          value={form.jurusan_siswa}
          onChange={handleChange}
        />
        <br />
        <br />
        <button type="submit">{editingData ? "Update" : "Tambah"}</button>
        {editingData && (
          <button
            type="button"
            onClick={() => {
              setEditingData(null);
              setForm({
                kode_siswa: "",
                nama_siswa: "",
                alamat_siswa: "",
                tgl_lahir_siswa: "",
                jurusan_siswa: "",
              });
            }}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}
