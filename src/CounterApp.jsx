// CounterApp.jsx - Componente funcional
const CounterApp = ({ value }) => {
    const [counter, setCounter] = React.useState(0);

    const incrementCounter = () => {
        setCounter(counter + 1);
    };

    const decrementCounter = () => {
        setCounter(counter - 1);
    };

    const resetCounter = () => {
        setCounter(0);
    };

    return (
        <div style={{
            textAlign: 'center', 
            padding: '20px',
            fontFamily: 'Arial, sans-serif'
        }}>
            <h1>CounterApp</h1>
            <h2>{value}</h2>
            <h3>{counter}</h3>
            
            <div style={{ marginTop: '20px' }}>
                <button 
                    onClick={incrementCounter}
                    style={{
                        margin: '5px',
                        padding: '10px 20px',
                        fontSize: '16px',
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    +1
                </button>
                
                <button 
                    onClick={decrementCounter}
                    style={{
                        margin: '5px',
                        padding: '10px 20px',
                        fontSize: '16px',
                        backgroundColor: '#f44336',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    -1
                </button>
                
                <button 
                    onClick={resetCounter}
                    style={{
                        margin: '5px',
                        padding: '10px 20px',
                        fontSize: '16px',
                        backgroundColor: '#008CBA',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    Reset
                </button>
            </div>
        </div>
    );
};

// Validación con PropTypes
CounterApp.propTypes = {
    value: PropTypes.number.isRequired
};

// Valor por defecto
CounterApp.defaultProps = {
    value: 0
};