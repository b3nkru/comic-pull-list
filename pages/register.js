import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Register() {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        address: "",
        dob: "",
    });
    const [message, setMessage] = useState("");

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { error } = await supabase.from("users").insert([
            {
                name: form.name,
                phone: form.phone,
                email: form.email,
                address: form.address,
                date_of_birth: form.dob,
            },
        ]);
        setMessage(error ? error.message : "Registration successful!");
    };

    return (
        <div className="max-w-md mx-auto mt-12 font-[Segoe UI]">
            <h1 className="text-2xl mb-4 font-bold text-center">
                Weekly Pull List Signup
            </h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                {["name", "phone", "email", "address", "dob"].map((f) => (
                    <input
                        key={f}
                        name={f}
                        type={f === "dob" ? "date" : f === "email" ? "email" : "text"}
                        placeholder={
                            f === "dob"
                                ? "Date of Birth"
                                : f.charAt(0).toUpperCase() + f.slice(1)
                        }
                        required
                        value={form[f]}
                        onChange={handleChange}
                        className="border rounded p-2"
                    />
                ))}
                <button
                    type="submit"
                    className="bg-blue-600 text-white rounded p-2 hover:bg-blue-700"
                >
                    Submit
                </button>
            </form>
            {message && <p className="mt-3 text-center">{message}</p>}
        </div>
    );
}