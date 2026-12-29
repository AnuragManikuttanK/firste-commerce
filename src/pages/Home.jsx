import Navbar from '../components/layout/Navbar';
import ProductCard from '../components/layout/ProductCard';
import Footer from '../components/layout/Footer';
import '../styles/Home.css';
import { useSelector,useDispatch } from 'react-redux';
import { useEffect,useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {fetchProducts} from "../redux/slices/productSlice";
import { getCategories } from '../services/categoryService';


function Home(){
    const {products,loading,error}=useSelector((state)=>state.products);
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const [categories,setCategories]=useState([]);

    useEffect(()=>{
        dispatch(fetchProducts());
    },[dispatch]);
    const featuredProducts=products.slice(0,4);

    useEffect(()=>{
        const fetchCategories=async()=>{
            try{
                const data=await getCategories();
                setCategories(data);
            }catch(error){
                console.log("Failed to fetch categories",error);
            }
        };
        fetchCategories();
    },[]);
    return(
        <div className='home'>
            <Navbar/>
            <section className='hero'>
                <div className='hero-content'>
                    <p className='hero-tag'>BRING NATURE CLOSER</p>
                    <h1>Create Your Own
                        <span>Little Green World</span>
                    </h1>
                    <p className='hero-description'>
                        Discover beautiful terrariums and mini gardens.
                        Bring a little piece of nature into your home.
                        </p>
                        <button 
                             className='shop-btn'
                             onClick={()=>navigate("/products")}>Explore Collection</button>
                        </div>
                        <div className='hero-image'>
                            <img 
                            src="/images/home.png"
                            alt='Indoor green plants'
                            />
                        </div>
            </section>

            <section className='categories' id='shop'>
                <div className='section-heading'>
                    <p>EXPLORE NATURE</p>
                    <h2>Shop By Category</h2>
                    <span>Find the perfect little garden for your space.</span>
                </div>
                <div className='category-container'>
                    {categories.map((category)=>(
                        <div 
                            className='category-card' 
                            key={category.id}
                            onClick={()=>navigate(`/products?category=${encodeURIComponent(category.category)}`)}>
                            <div className='category-image'>
                                <img 
                                src={category.image}
                                alt={category.name}
                                />
                            </div>
                            <div className='category-content'>
                                <h3>{category.category}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className='featured-products' id='featured'>
                <div className='section-heading'>
                    <p>OUR COLLECTION</p>
                    <h2>Featured Products</h2>
                    <span>Bring nature home with our special collection.</span>
                </div>
                <div className='product-container'>
                    {loading ? (
                        <p>Loading products...</p>
                    ) :error ? (
                        <p>{error}</p>
                    ): featuredProducts.length===0 ?(
                        <p>No products found.</p>
                    ):(featuredProducts.map((product)=>(
                        <ProductCard key={product.id} product={product}/>
                    )))}
                </div>
            </section>
            <button onClick={()=>navigate("/products")}>View All Products</button>
            <section className='why-choose'>
                <div className='section-heading'>
                    <p>WHY MOSSORA</p>
                    <h2>Why choose Mossora?</h2>
                    <span>Bring nature closer to your everyday life.</span>
                </div>
                <div className='benefits-container'>
                    <div className='benefit-card'>
                        <div className='benefit-icon'>🌿</div>
                        <h3>Natural Beauty</h3>
                        <p>Beautiful mini gardens inspired by nature.</p>
                    </div>
                    <div className='benefit-card'>
                        <div className='benefit-icon'>🎨</div>
                        <h3>Unique Designs</h3>
                        <p>Special terrarium designs for every space.</p>
                    </div>
                    <div className='benefit-card'>
                        <div className='benefit-icon'>📦</div>
                        <h3>Safe Packaging</h3>
                        <p>Carefully packed products delivered to you.</p>
                    </div>
                    <div className='benefit-card'>
                        <div className='benefit-icon'>💚</div>
                        <h3>Made with care</h3>
                        <p>Every little garden is created with love.</p>
                    </div>
                </div>
            </section>
            <Footer/>
        </div>
    );
}

export default Home;