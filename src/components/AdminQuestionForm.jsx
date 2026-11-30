    const AdminQuestionForm = () => (
    <form className="admin-question-form">
        <label htmlFor="admin-text">Texto de la pregunta</label>
        <input id="admin-text" type="text" />

        <label htmlFor="admin-type">Tipo</label>
        <select id="admin-type">
        <option value="single">Opción única</option>
        <option value="text">Texto</option>
        </select>

        <label htmlFor="admin-options">Opciones</label>
        <textarea id="admin-options" rows="3" aria-describedby="admin-options-hint" />
        <p id="admin-options-hint">Escribe una opción por línea.</p>

        <label htmlFor="admin-required">
        <input id="admin-required" type="checkbox" />
        Obligatoria
        </label>

        <button type="submit">Agregar pregunta</button>
    </form>
    );

    export default AdminQuestionForm;