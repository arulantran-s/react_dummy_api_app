
import React, { useEffect, useState } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

export default function App() {

  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetch(API_URL + "?_limit=5")
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  const addPost = async () => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title,
        body: "Sample body",
        userId: 1
      })
    });

    const newPost = await res.json();
    setPosts([newPost, ...posts]);
    setTitle("");
  };

  const deletePost = (id) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  return (
    <div style={{fontFamily:"Arial", padding:"40px"}}>

      <h1>React Dummy API Demo</h1>

      <div style={{marginBottom:"20px"}}>
        <input
          placeholder="Enter post title"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          style={{padding:"8px", marginRight:"10px"}}
        />
        <button onClick={addPost}>Add Post</button>
      </div>

      <h2>Posts</h2>

      {posts.map(post => (
        <div key={post.id} style={{
          border:"1px solid #ddd",
          padding:"10px",
          marginBottom:"10px",
          borderRadius:"6px"
        }}>

          <b>{post.title}</b>

          <br/>

          <button
            style={{marginTop:"8px"}}
            onClick={()=>deletePost(post.id)}
          >
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}
