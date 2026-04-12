/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeftIcon, SaveIcon, Trash2Icon } from "lucide-react";


export default function ProductPage () {
  const [ formData, setFormData ] = useState({
    name: "Keyboard",
    price: 0,
    image: "https:placeholder.com/image.jpg"
  })

  const loading = false
  const error = null
  const currentProduct = {
    name: "Keyboard",
    image: "https:placeholder.com/image.jpg"
  }
  

  const deleteProduct = async (id) => {
    // placeholder
  }

  const updateProduct = async (id) => {
    // placeholder
  }


  const navigate = useNavigate();
  const { id } = useParams();


  useEffect(() => {
    const fetchProduct = async (id) => {
    // placeholder
  }
  }, [])

  const handleDelete = async () => {
    await deleteProduct(id)
    navigate("/")
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading loading-spinner loading-lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="alert alert-error">{ error }</div>
      </div>
    )
  }


  return (
    <section className="container mx-auto px-4 py-8 max-w-4xl">
      <button
        className="btn btn-ghost mb-8"
        onClick={
          () => navigate("/")
        }
      >
        <ArrowLeftIcon className="size-4 mr-2" />
        Back to Main Page
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-lg overflow-hidden shadow-lg bg-base-100">
          <img
            src={ currentProduct?.image }
            alt={ currentProduct?.name }
            className="size-full object-cover"
          />
        </div>

        <div className="card bg-base-100 shadow-lg">

          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Edit Product</h2>

            <form
              className="space-y-6"
              onSubmit={
                (e) => {
                  e.preventDefault()
                  updateProduct(id)
                }
              }
            >

              <div className="form-control">
                <label htmlFor="product-name" className="label">
                  <span className="label-text text-base font-medium">Product Name:</span>
                </label>
                <input
                  type="text"
                  id="product-name"
                  name="product-name"
                  placeholder="Product name"
                  className="input input-bordered w-full"
                  value={ formData.name }
                  onChange={
                    (e) => setFormData({
                      ...formData, name: e.target.value
                    })
                  }
                />
              </div>

              <div className="form-control">
                <label htmlFor="price" className="label">
                  <span className="label-text text-base font-medium">Price:</span>
                </label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  className="input input-bordered w-full"
                  value={ formData.price }
                  onChange={
                    (e) => setFormData({
                      ...formData, price: e.target.value
                    })
                  }
                />
              </div>

              <div className="form-control">
                <label htmlFor="product-image" className="label">
                  <span className="label-text text-base font-medium">Product Image Url:</span>
                </label>
                <input
                  type="text"
                  id="product-image"
                  name="product-image"
                  placeholder="https:example.com/image.jpg"
                  className="input input-bordered w-full"
                  value={ formData.image }
                  onChange={
                    (e) => setFormData({
                      ...formData, image: e.target.value
                    })
                  }
                />
              </div>

              <div className="flex justify-between mt-8">
                <button
                  type="button"
                  className="btn btn-error"
                  onClick={ handleDelete }
                >
                  <Trash2Icon className="size-4 mr-2" />
                  Delete Product
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={
                    loading || !formData.name || !formData.price || !formData.image
                  }
                >
                  {
                    loading
                      ? (
                        <span className="loading loading-bars loading-sm" />
                      )
                      : (
                        <>
                          <SaveIcon className="size-4 mr-2" />
                          Save Changes
                        </>
                      )
                  }
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}