import blogPic from "./assets/blog-pic.jpg";
import { useRef, useEffect } from "react";
import Contact from "./Contact";
import "./blog.css";
import { Link, Outlet } from "react-router";
const blogs = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  title: "A Comprehensive Guide to SQL Server Data Tools for 2024",
  date: "Monday, September 2, 2024",
  description:
    "In the ever-evolving landscape of data management, SQL Server continues to be a cornerstone for businesses aiming to...",
  tags: "Microsoft Office, Quick Tips, SQL Server.",
}));

function Blog() {
  const contactRef = useRef(null);
  useEffect(() => {
    const scrollToContact = () => {
      contactRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("scrollToContact", scrollToContact);
    return () => window.removeEventListener("scrollToContact", scrollToContact);
  }, []);
  return (
    <>
      <div className="blog">
        <h1 className="blog-heading">Our Blog</h1>
        <div className="blog-grid">
          {blogs.map((blog) => (
            <div className="box-blog" key={blog.id}>
              <h2>{blog.title}</h2>
              <p className="p1">by DirectDeals | {blog.date}</p>
              <img src={blogPic} alt="Blog" />
              <p className="p2">Be the first of your friends to like this.</p>
              <p className="p3">{blog.description}</p>
              <p className="p4">{blog.tags}</p>
              <Link to="/blog/cardDetail">
                <button>Read More</button>
              </Link>
            </div>
          ))}
        </div>
      </div>
      <div ref={contactRef}>
        <Contact />
      </div>
      <Outlet />
    </>
  );
}

export default Blog;
