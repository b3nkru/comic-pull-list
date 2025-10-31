import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function SelectComics() {
    const [comics, setComics] = useState([]);
    const [selected, setSelected] = useState([]);
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState([]);

    useEffect(() => {
        const fetchComics = async () => {
            const { data } = await supabase.from("comics").select("*");
            setComics(data || []);
        };
        fetchComics();
    }, []);

    const toggleSelect = (comicId) => {
        setSelected((prev) => 
            prev.includes(comicId) ? prev.filter((id) => id !== comicId) : [...prev, comicId]
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { data: user } = await supabase
            .from("users")
            .select("id")
            .eq("email", email)
            .single();
        if (!user) return setMessage("no user found for that email!");

        const inserts = selected.map((comicId) => ({
            user_id: user.id,
            comic_id: comicId,
        }));

        const { error } = await supabase.from("pulls").insert(inserts);
        setMessage(error ? error.message : "Pull List saved!");
    };

    return (
    <div className="max-w-lg mx-auto mt-12 bg-white shadow-lg rounded-xl p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">Select Your Comics</h1>
      <input
        type="email"
        required
        placeholder="Enter your email to link your account"
        className="border p-2 w-full mb-4 rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <form onSubmit={handleSubmit}>
        <ul className="grid gap-2">
          {comics.map((comic) => (
            <li
              key={comic.id}
              onClick={() => toggleSelect(comic.id)}
              className={`cursor-pointer border rounded p-2 ${
                selected.includes(comic.id)
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {comic.title} <span className="text-sm text-gray-600">({comic.publisher})</span>
            </li>
          ))}
        </ul>
        <button
          type="submit"
          className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white p-2 rounded"
        >
          Save Pull List
        </button>
      </form>
      {message && <p className="mt-3 text-center">{message}</p>}
    </div>
  );
}