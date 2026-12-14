import { Radio, Radar } from "lucide-react";
import { LogoMark } from "../ui/Logo";

export function HeroSignal() {
  return (
    <figure className="signal-stage" aria-hidden="true">
      <div className="signal-stage__frame">
        <div className="signal-stage__grid" />
        <div className="signal-stage__spokes" />
        <div className="signal-stage__beam" />
        <div className="signal-stage__sweep" />

        <div className="signal-orbit signal-orbit--outer">
          <span className="signal-orbit__node signal-orbit__node--a" />
          <span className="signal-orbit__node signal-orbit__node--b" />
          <span className="signal-orbit__node signal-orbit__node--c" />
        </div>
        <div className="signal-orbit signal-orbit--middle">
          <span className="signal-orbit__node signal-orbit__node--d" />
          <span className="signal-orbit__node signal-orbit__node--e" />
        </div>
        <div className="signal-orbit signal-orbit--inner" />

        <div className="signal-core">
          <span className="signal-core__halo" />
          <LogoMark className="signal-core__mark" />
          <span className="signal-core__kicker">NODO CENTRAL</span>
          <strong className="signal-core__name">LNORTE</strong>
        </div>

        <div className="signal-chip signal-chip--coverage">
          <span className="signal-chip__label">
            <Radar size={13} />
            Zonas de cobertura
          </span>
          <span className="signal-chip__value">Chitagá · Cácota · Bábega</span>
        </div>

        <div className="signal-chip signal-chip--speed">
          <span className="signal-chip__mini">Hasta</span>
          <span className="signal-chip__number">
            300<small>Mbps</small>
          </span>
          <span className="signal-chip__caption">zona urbana</span>
        </div>

        <div className="signal-chip signal-chip--tech">
          <span className="status-dot" />
          <span>Fibra óptica</span>
          <span className="signal-chip__divider" />
          <span>Inalámbrico</span>
        </div>

        <span className="signal-axis signal-axis--left">FIBRA</span>
        <span className="signal-axis signal-axis--right">ENLACE</span>

        <div className="signal-stage__coordinates">
          <span>Norte de Santander</span>
          <span>Colombia</span>
        </div>

        <div className="signal-stage__readout">
          <span className="signal-stage__readout-icon">
            <Radio size={15} />
          </span>
          <span>
            <strong>SEÑAL LNORTE</strong>
            <small>Conectando comunidades</small>
          </span>
          <span className="signal-bars" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
      <figcaption>
        Infraestructura de fibra óptica y enlaces inalámbricos para acercar el futuro digital a
        nuestra región.
      </figcaption>
    </figure>
  );
}
