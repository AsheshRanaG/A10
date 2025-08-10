// anDJgv
import React, { Fragment, useEffect, useState } from "react";
import { BASE_URL } from "../../App";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Post = () => {
  const POST_URL = `${BASE_URL}/posts`;
  const [editPostId, setEditPostId] = useState(null);

  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [posts, setPosts] = useState([]);

  const createPost = async () => {
    const payload = {
      userId: 1,
      id: new Date().getTime(),
      title,
      body: desc,
    };
    // console.log(payload);
    try {
      await axios.post(POST_URL, payload);
    } catch (e) {
      console.log("Error creating post:", e);
    }
  };

  const editPost = (id) => {
    const clickedPost = posts.find((post) => post.id === id);
    setTitle(clickedPost.title);
    setDesc(clickedPost.body);
    setEditPostId(id);
  };

  const editPostAPI = async () => {
    const payload = {
      userId: 2,
      title,
      body: desc,
    };
    try {
      await axios.put(`${POST_URL}/${editPostId}`, payload);
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    const getPosts = async () => {
      const response = await axios.get(POST_URL);
      setPosts(response.data);
    };
    getPosts();
  }, []);

  return (
    <>
      <div>
        <button onClick={() => navigate("/users")}>Navigate to Users</button>
        <input
          value={title}
          type="text"
          placeholder="Title"
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          value={desc}
          rows={10}
          placeholder="Content"
          onChange={(e) => setDesc(e.target.value)}
        />
        <button onClick={createPost}>Hit create api</button>
        <button onClick={editPostAPI}>Edit post</button>
      </div>
      <div>
        {posts.map((post) => {
          return (
            <Fragment key={post.id}>
              <div
                style={{
                  backgroundColor: "lightgrey",
                  marginBottom: "8px",
                  padding: "6px",
                }}
              >
                {post.title}
                <hr />
                {post.body}
              </div>
              <button onClick={() => editPost(post.id)}>Edit</button>
              <button onClick={() => navigate(`post/${post.id}`)}>
                post details
              </button>
            </Fragment>
          );
        })}
      </div>
    </>
  );
};

export default Post;
