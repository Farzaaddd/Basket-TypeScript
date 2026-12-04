import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai'
import { Product } from '../../context/Products.types'
import { CartContext } from '../../context/cartContext';
import swal from 'sweetalert';

function Card({id, title, image, price, rating}: Product) {
    const context = useContext(CartContext);
    const navigate = useNavigate();

    const addToBasketHandler = () => {
        context.addProduct(id);
        swal({
            title: "Product Added To Basket",
            text: "You can check your basket by clicking on the basket icon in the top right corner.",
            icon: "success",
            buttons: ["Continue Shopping", "Go To Basket"],
        }).then((result) => {
            if(result) {
                navigate("/cart");
          }
        }
        );
    }
  return (
     <div className="card">
          <img
            src={image}
            alt="image"
          />
          <main>
            <p>{title.slice(0, 15)}...</p>
            <div className="card-details">
              <div>
                {Array(Math.ceil(rating.rate)).fill(0).map(()=> (<AiFillStar style={{ color: "orange" }} />))}
                {Array(5 - Math.ceil(rating.rate)).fill(0).map(()=> (<AiOutlineStar style={{ color: "orange" }} />))}
                {/* <AiFillStar style={{ color: "orange" }} />
                <AiFillStar style={{ color: "orange" }} />
                <AiFillStar style={{ color: "orange" }} />
                <AiFillStar style={{ color: "orange" }} />
                <AiFillStar style={{ color: "orange" }} /> */}
              </div>
              <p>{price}$</p>
            </div>
            <button onClick={addToBasketHandler}>Add to Basket</button>
          </main>
        </div>
  )
}

export default Card
