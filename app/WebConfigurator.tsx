"use client";

import { useMemo, useState } from "react";

const colors = [
  { name: "Azul", value: "#0b5f91" },
  { name: "Verde", value: "#00a99d" },
  { name: "Violeta", value: "#7654c4" },
  { name: "Naranja", value: "#e66c32" },
  { name: "Negro", value: "#17232d" },
];

const sectionOptions = ["Servicios", "Nosotros", "Productos", "Galería", "Contacto"];

export default function WebConfigurator() {
  const [business, setBusiness] = useState("Mi negocio");
  const [type, setType] = useState("Web informativa");
  const [style, setStyle] = useState("Moderno");
  const [color, setColor] = useState(colors[1].value);
  const [sections, setSections] = useState(["Servicios", "Nosotros", "Contacto"]);

  const toggleSection = (section: string) => {
    setSections((current) => current.includes(section) ? current.filter((item) => item !== section) : [...current, section]);
  };

  const message = useMemo(() => {
    const text = [
      "Hola Gestión Pro, armé una idea para mi web:",
      `Negocio: ${business || "Sin nombre"}`,
      `Tipo: ${type}`,
      `Estilo: ${style}`,
      `Color principal: ${colors.find((item) => item.value === color)?.name}`,
      `Secciones: ${sections.length ? sections.join(", ") : "A definir"}`,
      "Quiero recibir asesoramiento para avanzar.",
    ].join("\n");
    return `https://wa.me/5493416171435?text=${encodeURIComponent(text)}`;
  }, [business, type, style, color, sections]);

  return (
    <div className="configurator">
      <div className="config-panel">
        <div className="config-step"><span>01</span><label htmlFor="business">¿Cómo se llama tu negocio?</label><input id="business" value={business} onChange={(event) => setBusiness(event.target.value)} placeholder="Ej: Almacén Don José" maxLength={40} /></div>
        <div className="config-step"><span>02</span><fieldset><legend>¿Qué tipo de web necesitás?</legend><div className="choice-row">{["Web informativa", "Catálogo de productos"].map((item) => <button type="button" className={type === item ? "selected" : ""} onClick={() => setType(item)} key={item}>{item}</button>)}</div></fieldset></div>
        <div className="config-step"><span>03</span><fieldset><legend>Elegí un estilo</legend><div className="choice-row three">{["Moderno", "Elegante", "Energético"].map((item) => <button type="button" className={style === item ? "selected" : ""} onClick={() => setStyle(item)} key={item}>{item}</button>)}</div></fieldset></div>
        <div className="config-step"><span>04</span><fieldset><legend>Color principal</legend><div className="color-row">{colors.map((item) => <button type="button" className={color === item.value ? "selected" : ""} style={{ "--swatch": item.value } as React.CSSProperties} onClick={() => setColor(item.value)} aria-label={item.name} title={item.name} key={item.value} />)}</div></fieldset></div>
        <div className="config-step"><span>05</span><fieldset><legend>¿Qué secciones querés?</legend><div className="check-row">{sectionOptions.map((item) => <label key={item}><input type="checkbox" checked={sections.includes(item)} onChange={() => toggleSection(item)} /><i>✓</i>{item}</label>)}</div></fieldset></div>
      </div>

      <div className="config-result">
        <div className="preview-label"><span>VISTA PREVIA</span><i>Se actualiza con tus elecciones</i></div>
        <div className={`live-preview style-${style.toLowerCase()}`} style={{ "--client-color": color } as React.CSSProperties}>
          <div className="live-browser"><span /><span /><span /><small>{(business || "mi-negocio").toLowerCase().replaceAll(" ", "-")}.com</small></div>
          <div className="live-nav"><strong>{business || "Mi negocio"}</strong><span>{sections.slice(0, 3).join("   ")}</span></div>
          <div className="live-hero"><div><small>{type.toUpperCase()}</small><h3>Una nueva forma de<br /><em>mostrar lo que hacés.</em></h3><p>Una presentación clara, profesional y pensada para tus clientes.</p><button type="button">Conocé más →</button></div><div className="live-shape"><span>{business.slice(0, 1).toUpperCase() || "M"}</span></div></div>
        </div>
        <div className="idea-summary"><span><small>TIPO</small><strong>{type}</strong></span><span><small>ESTILO</small><strong>{style}</strong></span><span><small>SECCIONES</small><strong>{sections.length}</strong></span></div>
        <a className="button send-idea" href={message} target="_blank" rel="noreferrer"><img src="/whatsapp.svg" alt="" /> Enviar mi diseño por WhatsApp <span>→</span></a>
        <p className="config-note">Esto es una idea inicial. Después la convertimos en una web única para tu negocio.</p>
      </div>
    </div>
  );
}
