import { useState, useEffect } from "react";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !address || !phone) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (editIndex !== null) {
        await fetch(`http://localhost:3000/users/${editIndex}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, address, phone }),
        });

        const updatedUsers = [...users];
        updatedUsers[editIndex] = { name, email, address, phone };
        setUsers(updatedUsers);
        setEditIndex(null);

      } else {
        const response = await fetch("http://localhost:3000/users", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, address, phone }),
        });

        const data = await response.json();

        setUsers((prev) => [...prev, data.data]);
      }

      alert("Success!");

      setName("");
      setEmail("");
      setAddress("");
      setPhone("");

    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  const handleEdit = (index: number) => {
    const user = users[index];

    setName(user.name);
    setEmail(user.email);
    setAddress(user.address);
    setPhone(user.phone);

    setEditIndex(index);
  };

  const handleDelete = async (index: number) => {
    await fetch(`http://localhost:3000/users/${index}`, {
      method: "DELETE",
    });

    setUsers(users.filter((_, i) => i !== index));
  };

  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" /><br></br><br></br>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" /><br></br><br></br>
      <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" /><br></br><br></br>
      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" /><br></br><br></br>

      <button type="submit">
        {editIndex !== null ? "Update" : "Submit"}
      </button>

      <ul>
        {users.map((user, index) => (
          <li key={index}>
            {user.name} - {user.email} - {user.address} - {user.phone}

            <button type="button" onClick={() => handleEdit(index)}>
              Edit
            </button>

            <button type="button" onClick={() => handleDelete(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </form>
  );
}

export default Form;