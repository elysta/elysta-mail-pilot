import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';

// Sans ce garde-fou, la moindre erreur de rendu démonte toute l'app : page blanche sans explication.
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
        <h1 style={{ fontSize: 20 }}>Mail Pilot a rencontré une erreur d’affichage</h1>
        <pre style={{ whiteSpace: 'pre-wrap', background: '#fee2e2', color: '#7f1d1d', padding: 12 }}>{this.state.error.message}</pre>
        <button onClick={() => window.location.reload()}>Recharger</button>
      </div>
    );
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
