import "./Contact.css";
function Contact() {
  return (
    <div id="contact">
      <h1>Contact Us</h1>

      <p>Address: 123 College Street, Hyderabad</p>
      <p>Phone: +91 98765 43210</p>
      <p>Email: info@mycollege.com</p>

      <form>
        <input type="text" placeholder="Your Name" />
        <br /><br />

        <input type="email" placeholder="Your Email" />
        <br /><br />

        <textarea placeholder="Your Message"></textarea>
        <br /><br />

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}
export default Contact;
