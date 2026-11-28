function PengecekanUmur({ age }) {
  if (age >= 20) {
    return <p>Selamat anda sudah tua</p>;
  }

  if (age < 20) {
    return <p>Masih harus banyak belajar</p>;
  }

  return (
    <div>
      <p>Umur tidak valid</p>
    </div>
  );
}

export default PengecekanUmur;
