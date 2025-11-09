const jobsListingSection = document.querySelector('.job-listings');
const url = './data.json'
jobsListingSection?.addEventListener('click', function(event) {
    const element = event.target;

    if (element.classList.contains('button-apply-job')) {
        element.textContent = 'Aplicado'
        element.classList.add('is-applied')
        element.disabled = true;
    }
})

const container = document.querySelector('.job-listings');

if (container) {
    fetch(url)
        .then(data => data.json())
        .then(jobs => {
            jobs.forEach(job => {
                const article = document.createElement('article');
                article.className = 'job-listings-card';
                article.dataset.modalidad = job.data.modalidad;
                article.dataset.nivel = job.data.nivel;
                article.dataset.technology = job.data.technology;

                article.innerHTML =
                `
                    <div>
                        <h3>${job.titulo}</h3>
                        <small>${job.empresa} | ${job.ubicacion}</small>
                        <p>${job.descripcion}</p>
                    </div>
                    <button class="button-apply-job" class="button-apply-job">Aplicar</button>
                `
                container.appendChild(article);
            })
        })
}
