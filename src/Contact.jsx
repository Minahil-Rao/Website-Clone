import "./Contact.css";
function Contact() {
  return (
    <>
      <div className="c1">
        <div className="left-contact">
          <h1>
            <span style={{ color: "orange" }}>Contact</span>{" "}
            <span style={{ color: "#13294b" }}>Us</span>
          </h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo
            laudantium assumenda quos molestiae pariatur voluptate, cupiditate
            mollitia odit quibusdam.
          </p>
        </div>
        <div className="right-contact">
          <div className="square">
            <form className="form">
              <input type="text" placeholder="Your name*"></input>
              <input type="text" placeholder="Your email*"></input>
              <input
                type="text"
                placeholder="Your website (if you have one)*"
              ></input>
              <input
                type="text"
                placeholder="Tell us bit about your project*"
              ></input>
              <span className="cb">
                <input id="checkbox" type="checkbox"></input>I agree to the{" "}
                <u>privacy policy</u>{" "}
              </span>

              <button>Send</button>
            </form>
          </div>
        </div>
      </div>
      <footer className="footer">
        <p>© 2025 DevSpots. All Rights Reserved.</p>
      </footer>
    </>
  );
}
export default Contact;
