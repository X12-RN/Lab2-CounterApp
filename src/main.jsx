// main.jsx - Punto de entrada de la aplicación
const App = () => {
    return (
        <React.StrictMode>
            <CounterApp value={100} />
        </React.StrictMode>
    );
};

// Renderizar la aplicación
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);