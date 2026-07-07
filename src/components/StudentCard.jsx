function StudentCard(props) {
  return (
    <div className="card">
      <h3>{props.name}</h3>
      <p>Department: {props.dept}</p>
      <p>CGPA: {props.cgpa}</p>
    </div>
  );
}

export default StudentCard;