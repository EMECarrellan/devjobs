import { useState } from 'react'
import styles from './JobCard.module.css'

export function JobCard({ job }) {
    const [isApplied, setIsApplied] = useState(false);

    const handleApplyClick = () => {
        setIsApplied(true);
    }

    const buttonClass = isApplied ? 'button-apply-job is-applied' : 'button-apply-job';
    const buttonText = isApplied ? 'Aplicado' : 'Aplicar';

  return (
    <article
        className={styles.jobCard}
        data-modalidad={job.data.modalidad}
        data-nivel={job.data.nivel}
        data-technology={job.data.technology}
    >
        <div>
            <h3>{job.titulo}</h3>
            <small>{job.empresa} | {job.ubicacion}</small>
            <p>{job.descripcion}</p>
        </div>
        <button className={buttonClass} onClick={handleApplyClick} >{buttonText}</button>
    </article>
  )
}
