import { useState, useEffect } from "react";


function App() {
  const [listings, setListings] = useState(() => {
    return JSON.parse(localStorage.getItem("listings")) || [];
  });

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [search, setSearch] = useState("");
  const [image, setImage] = useState("");
  const [editingId, setEditingId] = useState("");

  useEffect(() => {
    localStorage.setItem("listings", JSON.stringify(listings));
  }, [listings]);
const openInMap = (location) => {
  const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
  window.open(url, "_blank");
};
 const addProperty = () => {
  if (!title.trim() || !price.trim() || !location.trim() || !image) {
    alert("Please fill all fields");
    return;
  }

  if (editingId) {
    // UPDATE
    const updatedListings = listings.map(item =>
      item.id === editingId
        ? { ...item, title, price, location, image }
        : item
    );

    setListings(updatedListings);
    setEditingId(null);
  } else {

    const newProperty = {
      id: Date.now(),
      title,
      price,
      location,
      image,
    };

    setListings([...listings, newProperty]);
  }

  
    setTitle("");
    setPrice("");
    setLocation("");
    setImage("");

  };
const startEdit = (item) => {
  setTitle(item.title);
  setPrice(item.price);
  setLocation(item.location);
  setImage(item.image);
  setEditingId(item.id);
};
  const deleteProperty = (id) => {
  const newListings = listings.filter(item => item.id !== id);
  setListings(newListings);
  };

  return (
    <div style={{ maxWidth: 500, margin: "20px auto", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>🏠  SUREPLUG FCT APARTMENTS</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}

      />
<input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result); // base64 image
      };
      reader.readAsDataURL(file);
    }
  }}
/>
      <button onClick={addProperty}>
  {editingId ? "Update Property" : "Add Property"}
</button>
      <input
  placeholder="Search by title or location"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{ width: "100%", padding: 10, marginTop: 10 }}
/>

      {listings
  .filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.location.toLowerCase().includes(search.toLowerCase())
  )
  .map((item, index) => (
        <div key={item.id}>
            <button onClick={() => startEdit(item)}>Edit</button>
            {item.image && (
              
  <img
    src={item.image}
    alt="property"
    style={{ width: "100%", height: 200, objectFit: "cover" }}
  />
)}
          <h3>{item.title}</h3>
          <p>{item.price}</p>
         <p 
  onClick={() => openInMap(item.location)} 
  style={{ color: "blue", cursor: "pointer" }}
>
  📍 {item.location}
 
</p>
 <a
  href={`https://wa.me/2348064623731?text=${encodeURIComponent(
  `Hello, I'm interested in the property "${item.title}" located at ${item.location}. Is it still available?`
)}`}
  target="_blank"
>
  <button style={{ backgroundColor: "green", color: "white" }}>
    💬 contact on WhatsApp
  </button>
</a>
          <button onClick={() => deleteProperty(item.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;