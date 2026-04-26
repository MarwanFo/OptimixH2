import { useWizard } from './hooks/useWizard';
import './App.css';

// Architecture components placeholders
const Header = () => <header>OptiMixH2 Architecture</header>;
const Footer = () => <footer>© 2026 OptiMixH2</footer>;

function App() {
  const wizard = useWizard();

  return (
    <div className="app-container">
      <Header />
      <main>
        <div className="step-container">
          {/* Le contenu du wizard sera rendu ici dynamiquement basé sur wizard.currentStep */}
          <p>Étape actuelle : {wizard.currentStep}</p>
          <button onClick={() => wizard.nextStep()}>Suivant</button>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
