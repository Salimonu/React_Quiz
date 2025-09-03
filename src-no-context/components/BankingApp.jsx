import { useReducer } from 'react';

const buttonStyle = {
  marginBottom: '15px',
  padding: '10px',
  fontSize: '20px',
  fontWeight: '600',
  cursor: 'pointer',
};

const initialstate = {
  balance: 0,
  loan: 0,
  isActive: false,
};

function reducer(state, action) {
  const onClose = state.loan === 0 && state.balance === 0;

  switch (action.type) {
    case 'OpenAccount':
      return {
        ...state,
        balance: state.balance + action.payload,
        isActive: true,
      };
    case 'Deposit':
      return { ...state, balance: state.balance + action.payload };
    case 'Withdraw':
      return { ...state, balance: state.balance - action.payload };
    case 'Loan':
      if (state.loan > 0) return state;

      return {
        ...state,
        balance: state.balance + action.payload,
        loan: action.payload,
      };
    case 'PayLoan':
      return {
        ...state,
        balance: state.balance - state.loan,
        loan: 0,
      };
    case 'CloseAccount':
      return onClose ? initialstate : state;
    default:
      throw new Error('Action unknown');
  }
}

function BankingApp() {
  const [{ balance, loan, isActive }, dispatch] = useReducer(
    reducer,
    initialstate
  );

  return (
    <>
      <h1>useReducer Bank Account </h1>
      <h2>Balance: {balance} </h2>
      <h2>Loan: {loan} </h2>
      <p>
        <button
          disabled={isActive}
          style={buttonStyle}
          onClick={() => dispatch({ type: 'OpenAccount', payload: 500 })}
        >
          Open account
        </button>
      </p>
      <p>
        <button
          disabled={!isActive}
          style={buttonStyle}
          onClick={() => dispatch({ type: 'Deposit', payload: 150 })}
        >
          Deposit 150
        </button>
      </p>
      <p>
        <button
          disabled={!isActive}
          style={buttonStyle}
          onClick={() => dispatch({ type: 'Withdraw', payload: 50 })}
        >
          Withdraw 50
        </button>{' '}
      </p>
      <p>
        <button
          disabled={!isActive}
          style={buttonStyle}
          onClick={() => dispatch({ type: 'Loan', payload: 5000 })}
        >
          Request a loan of 5000
        </button>{' '}
      </p>
      <p>
        <button
          disabled={!isActive}
          style={buttonStyle}
          onClick={() => dispatch({ type: 'PayLoan' })}
        >
          Pay loan
        </button>
      </p>
      <p>
        <button
          disabled={!isActive}
          style={buttonStyle}
          onClick={() => dispatch({ type: 'CloseAccount' })}
        >
          Close account
        </button>
      </p>
    </>
  );
}

export default BankingApp;
