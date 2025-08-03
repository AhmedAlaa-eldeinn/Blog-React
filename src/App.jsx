import { useState } from "react";
import postsData from "./data";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import PostCard from "./components/PostCard";
import Pagination from "./components/Pagination";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const categories = [...new Set(postsData.map((post) => post.category))];
  const postsPerPage = 6;

  const filteredPosts = postsData.filter((post) => {
    const matchesSearch = post.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory = category ? post.category === category : true;
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIdx = (currentPage - 1) * postsPerPage;
  const paginatedPosts = filteredPosts.slice(startIdx, startIdx + postsPerPage);

  function handleSearch(val) {
    setSearch(val);
    setCurrentPage(1);
  }
  function handleCategory(val) {
    setCategory(val);
    setCurrentPage(1);
  }

  return (
    <div>
      <Header />
      <div className="container">
        <SearchBar search={search} setSearch={handleSearch} />
        <CategoryFilter
          category={category}
          setCategory={handleCategory}
          categories={categories}
        />
        <div className="row">
          {paginatedPosts.length > 0 ? (
            paginatedPosts.map((post) => <PostCard key={post.id} post={post} />)
          ) : (
            <div className="col-12 text-center py-5">
              <h4>No posts found</h4>
            </div>
          )}
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
}

export default App;
