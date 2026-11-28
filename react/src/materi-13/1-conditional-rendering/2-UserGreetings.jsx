function UserGreetings({ name }) {
  return (
    <div>
      <h2>Profile</h2>
      <p>Halo, {name || 'Guest'} </p>
    </div>
  );
}

export default UserGreetings;
