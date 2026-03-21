import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";

// base url will be dynamic depending on the environment
const BASE_URL =
  import.meta.env.MODE === "development" ? "http://localhost:3000" : import.meta.env.VITE_API_URL || "";

export const useMangaStore = create((set, get) => ({
  // mangas state
  mangas: [],
  loading: false,
  error: null,
  currentManga: null,

  // form state
  formData: {
    title: "",
    author: "",
    volume: "",
    condition: "Mint",
    price: "",
    image: "",
    quantity: 1,
  },

  setFormData: (formData) => set({ formData }),
  resetForm: () => set({ formData: { title: "", author: "", volume: "", condition: "Mint", price: "", image: "", quantity: 1 } }),

  /**
   * Dispatches a POST request to add a new manga listing based on current form data.
   */
  addManga: async (e) => {
    e.preventDefault();
    set({ loading: true });

    try {
      const { formData } = get();
      await axios.post(`${BASE_URL}/api/mangas`, formData);
      await get().fetchMangas();
      get().resetForm();
      toast.success("Manga added successfully");
      document.getElementById("add_manga_modal").close();
    } catch (error) {
      console.log("Error in addManga function", error);
      toast.error("Something went wrong");
    } finally {
      set({ loading: false });
    }
  },

  /**
   * Fetches all manga from the backend API and updates the state.
   */
  fetchMangas: async () => {
    set({ loading: true });
    try {
      const response = await axios.get(`${BASE_URL}/api/mangas`);
      set({ mangas: response.data.data, error: null });
    } catch (err) {
      if (err.status == 429)
        set({ error: "Rate limit exceeded", mangas: [] });
      else set({ error: "Something went wrong", mangas: [] });
    } finally {
      set({ loading: false });
    }
  },

  deleteManga: async (id) => {
    console.log("deleteManga function called", id);
    set({ loading: true });
    try {
      await axios.delete(`${BASE_URL}/api/mangas/${id}`);
      set((prev) => ({
        mangas: prev.mangas.filter((manga) => manga.id !== id),
      }));
      toast.success("Manga deleted successfully");
    } catch (error) {
      console.log("Error in deleteManga function", error);
      toast.error("Something went wrong");
    } finally {
      set({ loading: false });
    }
  },

  fetchManga: async (id) => {
    set({ loading: true });
    try {
      const response = await axios.get(`${BASE_URL}/api/mangas/${id}`);
      set({
        currentManga: response.data.data,
        formData: response.data.data, // pre-fill form with current manga data
        error: null,
      });
    } catch (error) {
      console.log("Error in fetchManga function", error);
      set({ error: "Something went wrong", currentManga: null });
    } finally {
      set({ loading: false });
    }
  },
  updateManga: async (id) => {
    set({ loading: true });
    try {
      const { formData } = get();
      const response = await axios.put(
        `${BASE_URL}/api/mangas/${id}`,
        formData
      );
      set({ currentManga: response.data.data });
      toast.success("Manga updated successfully");
    } catch (error) {
      toast.error("Something went wrong");
      console.log("Error in updateManga function", error);
    } finally {
      set({ loading: false });
    }
  },

  updateMangaQuantity: async (id, quantity) => {
    // Optimistic update — update UI immediately
    set((state) => ({
      mangas: state.mangas.map((m) =>
        m.id === id ? { ...m, quantity } : m
      ),
    }));

    try {
      await axios.patch(`${BASE_URL}/api/mangas/${id}/quantity`, { quantity });
    } catch (error) {
      console.log("Error in updateMangaQuantity function", error);
      toast.error("Failed to update quantity");
      // Revert by refetching from server
      get().fetchMangas();
    }
  },
}));
