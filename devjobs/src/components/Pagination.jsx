export function Pagination({ currentPage = 1, totalPages = 5 }) {

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    const isFirstPage = currentPage === 1;
    const isLastPage = currentPage === totalPages;

    const stylePrevButton = isFirstPage ? { pointerEvents: 'none', opacity: 0.5 } : {};
    const styleNextButton = isLastPage ? { pointerEvents: 'none', opacity: 0.5 } : {};

  return (
      <nav>
        <a href="#" style={stylePrevButton}>&laquo;</a>
        {pages.map(page => (
            <a 
                href="#"
                className={page === currentPage ? 'is-active' : ''}
            >
                {page}
            </a>
        ))}
        <a href="#" style={styleNextButton}>&raquo;</a>
      </nav>
  )
}