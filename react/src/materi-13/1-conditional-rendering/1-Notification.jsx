function Notification({ errorMsg }) {
  return (
    <div>
      <h2>Notifikasi</h2>

      {errorMsg && <p style={{ color: 'red' }}>{errorMsg}</p>}
    </div>
  );
}

export default Notification;
