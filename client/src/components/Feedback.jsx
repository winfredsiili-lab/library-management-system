export const Loading = ({ text = 'Loading…' }) => <p className="state" role="status">{text}</p>;
export const ErrorMessage = ({ message }) => (message ? <p className="state error" role="alert">{message}</p> : null);
export const Empty = ({ text }) => <p className="state">{text}</p>;
export const Notice = ({ message }) => (message ? <p className="state success" role="status">{message}</p> : null);
