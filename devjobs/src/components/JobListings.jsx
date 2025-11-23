import { JobCard } from './JobCard.jsx';

export function JobListings({ jobs }) {
    return (
        <>
            <h2>Resultados de búsqueda</h2>
            <section className="job-listings">
                {jobs.map(job => (
                    <JobCard job= {job} key= {job.id} />
                    
                ))}

            </section>
        </> 
    )
}