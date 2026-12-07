type RouteLoaderProps = {
  destination?: string;
  overlay?: boolean;
};

export function RouteLoader({ destination, overlay = false }: RouteLoaderProps) {
  return (
    <div className={`route-loader${overlay ? " route-loader-overlay" : ""}`} role="status" aria-live="polite">
      <div className="route-loader-frame">
        <img className="route-loader-mark" src="/logo-mark.png" alt="" width="42" height="37" aria-hidden="true" />
        <div className="route-loader-message">
          <span>Futurvion</span>
          <strong>{destination ? `Opening ${destination}` : "Loading page"}</strong>
        </div>
        <div className="route-loader-track" aria-hidden="true"><span /></div>
      </div>
    </div>
  );
}
