import "./Cart.css"

function Cart() {



  return (

   <>
     <h1>Beautiful Online Store</h1>

     <div className="products">

        <div className="product">
        <img src="https://cdn.cdcare.app/product_images/eb6hyzEZPGyTH4qU0Y2B/image1" />
        <h3>Wireless Headphones</h3>
        <p class="price">$59</p>
        <button>Add to Cart</button>
    </div>

    <div className="product">
        <img src="https://www-konga-com-res.cloudinary.com/image/upload/f_auto,q_auto,w_800,c_limit/media/catalog/product/W/J/67343_1753355524.jpg"/>
        <h3>Smart Watch</h3>
        <p class="price">$120</p>
        <button>Add to Cart</button>
    </div>

    <div className="product">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6MBlSCRrZe-KIfFES27h6dRMSOMgqthFnl--aP4HKYhbjWNM_1blkt9I&s=10"/>
        <h3>Sneakers</h3>
        <p class="price">$75</p>
        <button >Add to Cart</button>
    </div>

    <div className="product">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFppA3WjKlcgiDvjIC8PhqDNfJCtLvEZGaSaOf3scM9ppa5ZeKQWnqzzs9&s=10"/>
        <h3>Backpack</h3>
        <p className="price">$40</p>
        <button >Add to Cart</button>
    </div>

</div>  


   </>

);
}


export default Cart;