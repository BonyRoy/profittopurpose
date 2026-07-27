import './LoadingFallback.css';

export default function LoadingFallback() {
  return (
    <div className="loading" role="status" aria-live="polite">
      <div className="loading__mark" aria-hidden="true" />
      <p className="loading__text brand-split">
        <span className="profit">Profit</span> <span className="purpose">To Purpose</span>
      </p>
    </div>
  );
}
