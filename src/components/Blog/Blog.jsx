import React from "react";
import { FaBookmark } from "react-icons/fa";

const Blog = ({ blog,handleBookmark,handleMarkAsRead}) => {
  // console.log(handleBookmark)
  // console.log(blog);
  return (
    <div className="m-2">
      <h1>{blog.id}</h1>

      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img
            className=" w-96 h-56 "
            src={blog.blogImageUrl}
            alt="blogImages"
          />
        </figure>
        <div className="card-body">
          <div className="author flex justify-around items-center">
            <h3>{blog.blogerName}</h3>
            <img
              className="w-16 rounded-full"
              src={blog.blogerImage}
              alt="bloger Image"
            />
            <button onClick={() => handleBookmark(blog)}><FaBookmark size={25} /></button>
          </div>
          <h2 className="card-title">{blog.title}</h2>
          <p>{blog.description} </p>
          <div className="flex items-center">
            {blog.hashtag.map((hash) => (
              <p>{hash}</p>
            ))}
          </div>
          <div className="card-actions justify-end">
            <button className="btn btn-primary" onClick={()=>handleMarkAsRead(blog.readingTime)}>Mark As Read</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
