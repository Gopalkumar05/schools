import { useForm } from "react-hook-form";
import React, { useState } from "react";
import '../app/globals.css';
import axios from "axios";

export default function AddSchool() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("address", data.address);
    formData.append("city", data.city);
    formData.append("state", data.state);
    formData.append("contact", data.contact);
    formData.append("email_id", data.email_id);
    if (data.image[0]) {
      formData.append("image", data.image[0]);
    }

    try {
      setLoading(true);
      const res = await axios.post("/api/schools/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(res.data.message);
      setErrorMessage(""); // Clear error message on success
      reset();
    } catch (err) {
      setErrorMessage("Failed to add school. Please check the form and try again.");
      setMessage(""); // Clear success message on error
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="max-w-xl w-full p-8 bg-white rounded-xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          Add New School 🏫
        </h1>

        {message && (
          <p className="text-green-700 bg-green-100 border border-green-200 p-3 rounded-md mb-4 text-center">
            {message}
          </p>
        )}
        {errorMessage && (
          <p className="text-red-700 bg-red-100 border border-red-200 p-3 rounded-md mb-4 text-center">
            {errorMessage}
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              School Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="e.g., Central High School"
              {...register("name", { required: true })}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
            />
            {errors.name && <p className="mt-1 text-sm text-red-500">School name is required.</p>}
          </div>

          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <input
              id="address"
              type="text"
              placeholder="1234 Elm Street"
              {...register("address", { required: true })}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 ${errors.address ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
            />
            {errors.address && <p className="mt-1 text-sm text-red-500">Address is required.</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                City
              </label>
              <input
                id="city"
                type="text"
                placeholder="e.g., Springfield"
                {...register("city", { required: true })}
                className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 ${errors.city ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
              />
              {errors.city && <p className="mt-1 text-sm text-red-500">City is required.</p>}
            </div>

            <div>
              <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">
                State
              </label>
              <input
                id="state"
                type="text"
                placeholder="e.g., IL"
                {...register("state", { required: true })}
                className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 ${errors.state ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
              />
              {errors.state && <p className="mt-1 text-sm text-red-500">State is required.</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-1">
                Contact Number
              </label>
              <input
                id="contact"
                type="tel"
                placeholder="e.g., 555-123-4567"
                {...register("contact", { required: true })}
                className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 ${errors.contact ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
              />
              {errors.contact && <p className="mt-1 text-sm text-red-500">Contact number is required.</p>}
            </div>

            <div>
              <label htmlFor="email_id" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                id="email_id"
                type="email"
                placeholder="contact@school.edu"
                {...register("email_id", { required: true })}
                className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 ${errors.email_id ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
              />
              {errors.email_id && <p className="mt-1 text-sm text-red-500">Valid email is required.</p>}
            </div>
          </div>

          <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">
              School Image
            </label>
            <input
              id="image"
              type="file"
              accept="image/*"
              {...register("image")}
              className="w-full text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full px-4 py-3 rounded-lg text-white font-semibold transition duration-300 ease-in-out ${loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {loading ? "Adding School..." : "Add School"}
          </button>
        </form>
      </div>
    </div>
  );
}