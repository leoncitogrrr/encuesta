import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Panel from "./components/Panel.jsx";
import RegisterForm from "./components/RegisterForm.jsx";

const App = () => (
  <>
    <Header />
    <main>
      <Panel id="register" title="Registro">
        <RegisterForm />
      </Panel>

      <Panel id="survey" title="Preguntas">
        <p>Aquí van las preguntas.</p>
      </Panel>

      <Panel id="admin" title="Administración">
        <p>Aquí va el formulario para agregar preguntas.</p>
      </Panel>
    </main>
    <Footer />
  </>
);

export default App;