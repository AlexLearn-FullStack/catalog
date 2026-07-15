import { useProduct } from "../hooks/useproduct";
import {
  DollarSignIcon, ImageIcon, 
  Package2Icon, PlusCircleIcon
} from "lucide-react";
import { close } from "../utils";


export default function AddProductModal () {
  const { addProduct, formData, setFormData, loading } = useProduct();


  return (
    <dialog id="add-product-modal" className="modal">
      <div className="modal-box">

        <button
          type="button"
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          onClick={ close }
          aria-label="exit dialog"
        >X</button>

        <h3 className="font-bold text-xl mb-8">Add new Product</h3>

        <form className="space-y-6" onSubmit={ addProduct }>
          <div className="grid gap-6">
            <div className="form-control">
              <label htmlFor="product-name" className="label">
                <span className="label-text text-base font-medium">Product Name:</span>
              </label>
              <div className="relative">
                <div
                  className="absolute z-1 inset-y-0 left-0 pl-3 flex items-center pointer-events-none opacity-75 text-base-content/50"
                >
                  <Package2Icon className="size-5" />
                </div>
                <input
                  type="text"
                  name="product-name"
                  id="product-name"
                  placeholder="Enter product name"
                  className="input input-bordered w-full pl-10 py-3 focus:input-primary transition-colors duration-200"
                  value={formData.name}
                  onChange={
                    (e) => setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="form-control">
              <label htmlFor="price" className="label">
                <span className="label-text text-base font-medium">Price:</span>
              </label>
              <div className="relative">
                <div
                  className="absolute z-1 inset-y-0 left-0 pl-3 flex items-center pointer-events-none opacity-75 text-base-content/50"
                >
                  <DollarSignIcon className="size-5" />
                </div>
                <input
                  type="number"
                  name="price"
                  id="price"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  className="input input-bordered w-full pl-10 py-3 focus:input-primary transition-colors duration-200"
                  value={formData.price}
                  onChange={
                    (e) => setFormData({ ...formData, price: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="form-control">
              <label htmlFor="product-image" className="label">
                <span className="label-text text-base font-medium">Image Url:</span>
              </label>
              <div className="relative">
                <div
                  className="absolute z-1 inset-y-0 left-0 pl-3 flex items-center pointer-events-none opacity-75 text-base-content/50"
                >
                  <ImageIcon className="size-5" />
                </div>
                <input
                  type="text"
                  name="product-image"
                  id="product-image"
                  placeholder="https://example.com/image.jpg"
                  className="input input-bordered w-full pl-10 py-3 focus:input-primary transition-colors duration-200"
                  value={formData.image}
                  onChange={
                    (e) => setFormData({ ...formData, image: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          <div className="modal-action">
            
            <button
              className="btn btn-ghost"
              type="button"
              onClick={ close }
              aria-label="close dialog"
            >Close</button>

            <button
              type="submit"
              className="btn btn-primary min-w-30"
              disabled={
                !formData.name || !formData.price || !formData.image || loading
              }
            >
              {
                loading
                  ? (
                    <span className="loading loading-bars loading-sm" />
                  )
                  : (
                    <>
                      <PlusCircleIcon className="size-5 mr-2" />
                      Add Product
                    </>
                  )
              }
            </button>
          </div>
        </form>

      </div>

      <form method="dialog" className="modal-backdrop">
        <button aria-label="dialog end"></button>
      </form>    
    </dialog>
  );
}