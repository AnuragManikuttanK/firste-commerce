import '../styles/Products.css';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ProductCard from '../components/layout/ProductCard';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../redux/slices/productSlice';


function Products() {
    const { products, loading, error } = useSelector((state) => state.products);
    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();
    const [category, setCategory] = useState(searchParams.get("category") || "All");
    const search = searchParams.get("search") || "";
    const [sort, setSort] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 8;
    const productsRef = useRef(null);
    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);
    const categories = ["All", ...new Set(products.map((product) => product.category))];

    const searchTerm = search.toLowerCase().trim();

    let filteredProducts = products.filter((product) => {
        const matchesSearch = product.title.toLowerCase().includes(searchTerm) || product.category.toLowerCase().includes(searchTerm);


        const matchesCategory = searchTerm  !== ""||category === "All" || product.category === category;
        return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const startIndex = (currentPage - 1) * productsPerPage;
    const currentProducts = filteredProducts.slice(
        startIndex,
        startIndex + productsPerPage
    );

    
    useEffect(() => {
        productsRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, [currentPage]);
    return (
        <div className='products-page'>
            <Navbar />
            <section className='products-header'>
                <p>EXPLORE OUR COLLECTION</p>
                <h1>All Products</h1>
                <span>Discover beautiful terrariums and mini gardens.</span>
            </section>
            <section className='products-section'>
                <div className='products-top'>
                    <h2>Our Products</h2>
                    <div className='products-filters'>
                        <select
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value);
                                setCurrentPage(1);
                            }}>{categories.map((item) => (
                                <option key={item} value={item}>
                                    {item === "All" ? "All Categories" : item}
                                </option>
                            ))}
                        </select>
                        <select
                            value={sort}
                            onChange={(e) => {
                                setSort(e.target.value)
                                setCurrentPage(1)
                            }
                            }>
                            <option value="" >Sort By</option>
                            <option value="low">Price: Low to High</option>
                            <option value="high">Price: High to Low</option>
                        </select>
                    </div>
                </div>
                <div className='products-content ' ref={productsRef}>
                    <div className='products-grid'>
                        {loading ? (
                            <p>Loading products...</p>
                        ) : error ? (
                            <p>{error}</p>
                        ) : currentProducts.length === 0 ? (
                            <p>No products found.</p>
                        ) : (
                            currentProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))
                        )}
                    </div>
                </div>
                {!loading && !error && totalPages > 1 && (
                    <div className='pagination'>
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(currentPage - 1)}>Previous</button>

                        <span>Page {currentPage} of {totalPages}</span>
                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
                    </div>
                )}
            </section>
            <Footer />
        </div>
    )
}

export default Products;