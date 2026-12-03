    const TextAnswer = ({ questionId }) => {
    const handleChange = (event) => {
        console.log("Texto escrito:", questionId, event.target.value);
    };

    return (
        <div className="text-answer">
        <label htmlFor={`question-${questionId}-answer`}>Tu respuesta</label>
        <textarea
            id={`question-${questionId}-answer`}
            name={`question-${questionId}`}
            rows="3"
            onChange={handleChange}
        />
        </div>
    );
    };

    export default TextAnswer;