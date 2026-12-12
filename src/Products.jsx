import { useEffect, useState } from 'react';
import Card from '../Card'
function Products() {
    const [product, setproduct] = useState([])
    const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((products) => setproduct(products))
      .catch(() => setproduct([]))
      .finally(() => setLoading(false));
  }, [])
  
   
  return (
    <>
     <section className="page">
       <div className="container">
         <div className="page-heading">
           <p className="eyebrow">Marketplace</p>
           <h1>Explore products.</h1>
           <p>Discover investment options and curated opportunities.</p>
         </div>
         <div className="product-grid">
           {loading && <div className="empty-state">Loading products...</div>}
           {!loading && product.length === 0 && <div className="empty-state">No products are available right now.</div>}
           {product.map((n, index) => (
             <Card key={n.id || index} image={n.image} title={n.title} price={n.price} />
           ))}
         </div>
       </div>
     </section>
    
    </>
  )
}

export default Products