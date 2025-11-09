

const filterLocation = document.querySelector("#filter-location")

if (filterLocation) {
    filterLocation.addEventListener('change', function() {
        const jobs = document.querySelectorAll('.job-listings-card');
        const selectedValue = filterLocation.value;

        jobs.forEach(job => {
            const modalidad = job.dataset.modalidad
            const isShown = selectedValue === '' || selectedValue === modalidad ;
            job.classList.toggle('is-hidden', !isShown);
        })
    })
}

const filterLevel = document.querySelector("#filter-experience-level")

if (filterLevel) {
    filterLevel.addEventListener('change', function() {
        const jobs = document.querySelectorAll('.job-listings-card');
        const selectedValue = filterLevel.value;

        jobs.forEach(job => {
            const nivel = job.dataset.nivel
            const isShown = selectedValue === '' || selectedValue === nivel ;
            job.classList.toggle('is-hidden', !isShown);
        })
    })
}

const filterTechnology = document.querySelector("#filter-technology")

if (filterTechnology) {
    filterTechnology.addEventListener('change', function() {
        const jobs = document.querySelectorAll('.job-listings-card');
        const selectedValue = filterTechnology.value;

        jobs.forEach(job => {
            let technology = job.dataset.technology
            technology = technology.toLowerCase().split(",").filter(tech => {
                return tech === selectedValue ? technology = tech : ''
            })
            const isShown = selectedValue === '' || selectedValue === technology.join('') ;
            job.classList.toggle('is-hidden', !isShown);
        })
    })
}

