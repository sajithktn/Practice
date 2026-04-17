import { useState } from "react";

function App() {
  const data = [1,2,3,4,5,6,7,8,9,10];
  
  const itemsPerPage = 3;
  const[currentPage, setCurrentPage] = useState(1);

  const totalPAges = Math.ceil(data.length / itemsPerPage);

  const start = (currentPage -1) * itemsPerPage;
  const currentItems = data.slice(start, start + itemsPerPage)

return(
  <div>
    <h1>pagination</h1>

    {currentItems.map((item) => (
      <p key={item}>{item}</p>
    ))}

    <button 
    onClick={() => setCurrentPage(currentPage - 1)}
    disabled={currentPage === 1}
    >
      Prev
    </button>

    {[1,2,3,4].map((page) => (
      <button
      key={page}
      onClick={() => setCurrentPage(page)}
      >
        {page}
      </button>
    ))}

    <button 
    onClick={() => setCurrentPage(currentPage + 1)}
    disabled={currentPage === totalPAges}
    >
      Next
    </button>
  </div>
);
}

export default App;