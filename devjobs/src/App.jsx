import './App.css'

import { useState } from 'react'
import { Header } from './components/Header.jsx'
import { Footer } from './components/Footer.jsx'
import { Pagination } from './components/Pagination.jsx'
import { SearchFormSection } from './components/SearchFormSection.jsx'
import { JobListings } from './components/JobListings.jsx'

import jobsData from './data.json';

const RESULTS_PER_PAGE = 3;


function App() {
  const [filters, setFilters] = useState({
    technology: '',
    modalidad: '',
    experiencia: ''
  });
  const [textToFilter, setTextToFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const jobsFilteredByFilters = jobsData.filter(job => {
    let tech = Array.isArray(job.data.technology) ? job.data.technology : [job.data.technology];
    tech = tech.map(t => t.toLowerCase().trim());
    
    return (
      (filters.modalidad === '' || job.data.modalidad === filters.modalidad) &&
      (filters.experiencia === '' || job.data.nivel === filters.experiencia) &&
      (filters.technology === '' || tech.includes(filters.technology))
    )
  })

  const jobsWithTextFilter = textToFilter === ''
  ? jobsFilteredByFilters
  : jobsFilteredByFilters.filter(job => {
      return job.titulo.toLowerCase().includes(textToFilter.toLowerCase())
  })

  const totalPages = Math.ceil(jobsWithTextFilter.length / RESULTS_PER_PAGE)

  const pagedResults = jobsWithTextFilter.slice(
    (currentPage - 1) * RESULTS_PER_PAGE,
    currentPage * RESULTS_PER_PAGE
  )

  const handlePageChange = (page) => {
    setCurrentPage(page);
  }

  const handleSearch = (filters) => {
    setFilters(filters);
    setCurrentPage(1);
  }

  const handleTextFilter = (newTextToFilter) => {
    setTextToFilter(newTextToFilter);
    setCurrentPage(1);
  }

  return (
    <>
    <Header />
    <main className="jobs-search">
      <SearchFormSection onSearch={handleSearch} onTextFilter={handleTextFilter} />
      <JobListings jobs={pagedResults} />
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange}  />
    </main>
      <Footer />
    </>
  )
}

export default App
