import { JobCard } from './JobCard.jsx';

export function JobListings() {
    return (
        <>
            <h2>Resultados de búsqueda</h2>
            <section className="job-listings">
            <JobCard
            title="Desarrollador Frontend"
            empresa="Tech Solutions"
            ubicacion="Remoto"
            descripcion="Buscamos un desarrollador frontend con experiencia en React y CSS."
            />
            <JobCard
            title="Desarrollador Frontend"
            empresa="Tech Solutions"
            ubicacion="Remoto"
            descripcion="Buscamos un desarrollador frontend con experiencia en React y CSS."
            />
            {/* <!-- Se cargarán los empleos desde la Database --> */}

            </section>
        </> 
    )
}