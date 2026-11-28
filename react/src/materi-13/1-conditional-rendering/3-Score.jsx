function Score({ score }) {
  return (
    <div>
      <p>Your score : {score ?? 'Not Available'}</p>
    </div>
  );
}
export default Score;
