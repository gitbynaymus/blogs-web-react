import { useState } from "react";
import "./App.css";
import Blogs from "./components/Blogs/Blogs";
import Navbar from "./components/Navbar/Navbar";

function App() {
  const [bookmarked, setBookmarked] = useState([]);
  const [readingTime, setReadingTime] = useState(0);



  const handleBookmark = (blog) => {
    // console.log("bookmark e click poreche vai",blog);
    setBookmarked([...bookmarked, blog]);
  };
  // console.log(bookmarked);


  const handleMarkAsRead = (time) =>{
    // console.log("mark button clicked",time)
    const newTime = readingTime + time;
    setReadingTime(newTime)
  }

  console.log(readingTime);

  return (
    <>
      <Navbar></Navbar>

      <div className="main-container flex text-center">
        <div className="left-container w-[70%]">
          <Blogs 
          handleBookmark={handleBookmark}
          handleMarkAsRead={handleMarkAsRead}>
          </Blogs>
        </div>
        <div className="right-container w-[30%] ">
          <h1>Reading time: {readingTime} Minutes </h1>
          <h1>Bookmarked count: {bookmarked.length} </h1>
          <div >
            {bookmarked.map((marked) => (
              <p className="border-2 m-5 ">{marked.title}</p>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
