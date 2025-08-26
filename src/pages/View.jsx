
import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishlist } from '../redux/slices/wishlistSlice'

const View = () => {
  const dispatch=useDispatch()
  const userWishlist=useSelector(state=>state.wishlistReducer)

  
  

  const { id } = useParams()
  console.log(id)

  const { allProducts } = useSelector(state => state.productReducer)
  console.log(allProducts)

  // ✅ define product state
  const [product, setProduct] = useState(null)

  useEffect(() => {
    let products = allProducts

    // ✅ check sessionStorage fallback
    if (sessionStorage.getItem('allProducts')) {
      products = JSON.parse(sessionStorage.getItem('allProducts'))
    }

    // ✅ safely set product
    if (products?.length > 0) {
      setProduct(products.find(item => item.id == id))
    }
  }, [allProducts, id])

  console.log(product)
  const handleWishlist = ()=>{
    const existingWishlist =userWishlist?.find(item=>item?.id==id)
    if(existingWishlist){
      alert("product already exist in wishlist")
    }else{
      dispatch(addToWishlist(product))
      alert("Product added to wishlist")
    }
  }

  return (
    <>
      <Header />
      <div className="flex flex-col mx-5">
        <div className="grid grid-cols-2 gap-10 items-center h-screen">
          {/* Product Image */}
          <div className="flex justify-center">
            <img
              className="rounded shadow-lg"
              width={350}
              height={250}
              src={product?.thumbnail}
              alt="Product"
            />
          </div>

          {/* Product Details */}
          <div className="space-y-4">
            <h3 className="font-bold text-gray-600">{product?.id}</h3>
            <h1 className="text-5xl font-bold">{product?.title}</h1>
            <h4 className="font-bold text-red-600 text-xl">{product?.price}</h4>
            <h4 className="text-gray-700">{product?.brand}</h4>
            <h4 className="text-gray-700">{product?.category}:</h4>
            <p className="text-gray-600">
              <span className="font-bold">Description</span>: Lorem ipsum dolor
              sit amet, consectetur adipisicing elit. Et architecto nobis
              consequuntur unde fugit eos, aut fugiat sunt laudantium.
              Accusantium asperiores recusandae, aut blanditiis itaque temporibus
              illum dolorem quos nihil.
            </p>
            <h3 className="font-bold">Client reviews</h3>
            {product?.reviews?.length > 0 ? (
              product?.reviews?.map(item => (
                <div key={item.date} className="shadow border rounded p-2 mb-2">
                  <h5>
                    <span className="font-bold">{item?.reviewerName}</span>:{" "}
                    <span>{item?.comment}</span>
                  </h5>
                  <p>
                    Rating :{item?.rating}{" "}
                    <i className="fa-solid fa-star text-yellow-400"></i>{" "}
                  </p>
                </div>
              ))
            ) : (
              <div className="font-bold text-red-600 ">No review Yet</div>
            )}
            {/* Action Buttons */}
            <div className="flex gap-4 mt-6">
              <button onClick={handleWishlist} className="bg-blue-800 rounded text-white px-4 py-2 hover:bg-blue-900 ">
                ADD TO WISHLIST
              </button>
              <button className="bg-green-800 rounded text-white px-4 py-2 hover:bg-green-900 ">
                ADD TO CART
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default View
