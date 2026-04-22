import React, { useState, useEffect } from 'react';
import axios from 'axios';
const Feed = () => {
    const [posts, setposts] = useState([{
        _id:"1",
        image:"https://ik.imagekit.io/unmr4fpnu/image_ulyL4rk9a.jpg",
        caption:"Lets trade BTC today!"  
    }])

    useEffect(()=>{
        axios.get('http://localhost:3000/posts')
            .then((res)=>{
                setposts(res.data.posts)
            });
        },[])

  return (
    <section className='feed-section'>
        {
            posts.length > 0 ? (
                posts.map((post) => (
                    <div key={post._id} className='post-card'>
                        <img src={post.image} alt={post.caption} className='post-image'/>           
                        <p>{post.caption}</p>
                    </div>
                ))
            ) : (
                <p>No posts available.</p>
            )
        }
    </section>
  )
}

export default Feed