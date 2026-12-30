
export default function CelestialBackground() {
    return (
      <div className="celestial-background" aria-hidden="true">
  
        <div className="celestial-nebula" />
  
        {/* MOON */}
        <div className="celestial-moon">
          <span className="moon-crater crater-one" />
          <span className="moon-crater crater-two" />
          <span className="moon-crater crater-three" />
          <span className="moon-crater crater-four" />
          <span className="moon-crater crater-five" />
        </div>
  
        {/* STATIONARY STARS */}
        {Array.from({ length: 30 }, (_, i) => (
          <span
            key={`star-${i}`}
            className="celestial-star"
            style={{
              left: `${(i * 37.7) % 100}%`,
              top: `${(i * 19.3) % 100}%`,
              width: `${3 + (i % 4) * 2}px`,
              height: `${3 + (i % 4) * 2}px`,
              animationDelay: `${-(i % 7)}s`,
            }}
          />
        ))}
  
        {/* LARGE SHOOTING STARS */}
        {Array.from({ length: 5 }, (_, i) => (
          <span
            key={`meteor-${i}`}
            className="shooting-star"
            style={{
              top: `${(i * 23) % 100}%`,
              left: `${35 + (i * 29) % 90}%`,
              width: `${140 + (i % 5) * 35}px`,
              animationDuration: `${18 + (i % 5) * 3}s`,
              animationDelay: `${-i * 4.5}s`,
            }}
          />
        ))}
  
      </div>
    );
  }
  