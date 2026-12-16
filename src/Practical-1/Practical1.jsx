
function Student(props) {
    return (
        <div>
            <h2>Student Details</h2>

            <p>Name: {props.name}</p>
            <p>Marks: {props.marks}</p>

            {props.marks >= 40 ? (
                <h3>Result: Pass</h3>
            ) : (
                <h3>Result: Fail</h3>
            )}
        </div>
    );
}

function Practical1() {
    return (
        <div>
            <h1>Practical 1</h1>
            <h2>Student Result Application</h2>

            <Student name="Aryan" marks={85} />
        </div>
    );
}

export default Practical1;
