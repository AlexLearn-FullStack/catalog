import axios from "axios"
import toast from "react-hot-toast";
import { create } from "zustand";
import { close } from "../utils";


const BASE_URL = "http://localhost:5500"

export const useProduct = create((set, get) => (
  {

    products: [],
    loading: false,
    error: null,
    currentProduct: null,

    formData: {
      name: "",
      price: "",
      image: ""
    },

    setFormData: (formData) => set({ formData }),
    resetForm: () => set(
      { formData: { name: "", price: "", image: "" } }
    ),


    addProduct: async (e) => {
      e.preventDefault()
      set({ loading: true })

      try {
        const { formData } = get()
        await axios.post(`${BASE_URL}/api/products`, formData)
        await get().fetchProducts()
        toast.success("Product added successfully!")
      }
      catch (e) {
        console.error(`Error adding product: ${e}`)
        toast.error("Unable to add product. Try again later.")
      }
      finally {
        set({ loading: false })
        get().resetForm()
        close();
      }
    },


    fetchProducts: async () => {
      set({ loading: true })
      try {
        const res = await axios.get(`${BASE_URL}/api/products`)
        set({ products: res.data, error: null })
      }
      catch (e) {
        if (e.response?.status === 429) {
          set({ error: "Rate limit exceeded", products: [] })
        } else {
          set({ error: "Something went wrong while fetching products" })
        }
      }
      finally {
        set({ loading: false })
      }
    },


    fetchProduct: async (id) => {
      set({ loading: true })

      try {
        const res = await axios.get(`${BASE_URL}/api/products/${id}`)
        set({
          currentProduct: res.data,
          formData: res.data,
          error: null
        })
      }
      catch (e) {
        console.error(`Error fetching product: ${e}`)
        set({
          error: "Error fetching product. Try again later!",
          currentProduct: null
        })
      }
      finally {
        set({ loading: false })
      }
    },


    updateProduct: async (id) => {
      set({ loading: true })

      try {
        const { formData } = get();
        const res = await axios.patch(`${BASE_URL}/api/products/${id}`, formData)
        set({ currentProduct: res.data })
        toast.success("Product updated successfully!")
      }
      catch (e) {
        console.error(`Error updating product: ${e}`)
        toast.error("Error updating product. Try again later!")
      }
      finally {
        set({ loading: false })
      }
    },


    deleteProduct: async (id) => {
      set({ loading: true })
      try {
        await axios.delete(`${BASE_URL}/api/products/${id}`)

        const { products } = get();
        set({
          products: products.filter(product => product.id !== id)
        });

        toast.success("Product deleted successfully")
      }
      catch (e) {
        console.error(`Error deleting product: ${e}`)
        toast.error("Unable to delete product. Try again later.")
      }
      finally {
        set({ loading: false });
      }
    },

  }
))