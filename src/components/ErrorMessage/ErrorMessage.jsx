import './ErrorMessage.css';

const ErrorMessage = ({ message }) => {
  return (
    <div className="error-message">
      <p className="error-title">Error</p>
      <p className="error-content">{message}</p>
    </div>
  );
};

export default ErrorMessage;