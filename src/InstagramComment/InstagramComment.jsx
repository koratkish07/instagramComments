

import { useState } from 'react';
import '../App.css';

const Comment = () => {

    // ✅ Comments State (Dynamic)
    const [comments, setComments] = useState([]);

    // ✅ Input State
    const [input, setInput] = useState("");

    // ✅ Add Comment Function
    const handleAddComment = () => {
        if (input.trim() === "") return;

        const newComment = {
            user: "krish_korat",
            text: input
        };

        setComments(prev => [...prev, newComment]);
        setInput("");
    };

    return (
        <main className="feed-container">
            <article className="post-card" aria-label="Instagram post">

                {/* 🔥 HEADER (UNCHANGED) */}
                <header className="post-header">
                    <div className="user-info">
                        <img src="https://i.pravatar.cc/150?u=1" alt="avatar" className="avatar" />
                        <span className="username">minimal_vibe</span>
                    </div>
                    <button className="icon-btn" aria-label="More options">
                        <i className="fa-solid fa-ellipsis"></i>
                    </button>
                </header>

                {/* 🔥 IMAGE (UNCHANGED) */}
                <div className="post-image">
                    <img src="https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=" />
                </div>

                {/* 🔥 CONTENT */}
                <div className="post-content">

                    {/* Buttons */}
                    <div className="action-buttons">
                        <div className="left-actions">
                            <button className="icon-btn"><i className="fa-regular fa-heart"></i></button>
                            <button className="icon-btn"><i className="fa-regular fa-comment"></i></button>
                            <button className="icon-btn"><i className="fa-regular fa-paper-plane"></i></button>
                        </div>
                        <button className="icon-btn"><i className="fa-regular fa-bookmark"></i></button>
                    </div>

                    <div className="likes-count">8,432 likes</div>

                    <div className="caption">
                        <span className="username">minimal_vibe</span> Finding peace in the details 🌿
                    </div>

                    {/* 🔥 DYNAMIC COMMENTS */}
                    <div className="comment-list">
                        {comments.map((c, index) => (
                            <div className="comment" key={index}>
                                <span className="username">{c.user}</span> {c.text}
                            </div>
                        ))}
                    </div>

                </div>

                {/* 🔥 FOOTER */}
                <footer className="post-footer">
                    <div className="input-container">
                        <input
                            type="text"
                            placeholder="Add a comment..."
                            className="comment-input"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                    </div>
                    <button className="post-btn" onClick={handleAddComment}>
                        Post
                    </button>
                </footer>

            </article>
        </main>
    );
}

export default Comment;