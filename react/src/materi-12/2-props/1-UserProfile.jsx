function UserProfile(props) {
  return (
    <>
      <h2>UserProfile</h2>
      <p>Nama : {props.nama}</p>
      <p>Umur : {props.umur}</p>
      <p>Alamat : {props.alamat}</p>
    </>
  );
}

export default UserProfile;
