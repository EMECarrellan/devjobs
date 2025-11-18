// Crear componente JobCard y usar enApp.jsx
export function JobCard({ title, empresa, ubicacion, descripcion }) {
  return (
    <article className="job-listings-card">
        <div>
            <h3>{title}</h3>
            <small>{empresa} | {ubicacion}</small>
            <p>{descripcion}</p>
        </div>
        <button className="button-apply-job">Aplicar</button>
    </article>
  );
}
