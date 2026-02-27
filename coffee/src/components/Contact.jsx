import React from 'react'

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-left">
        <h2>Get in Touch</h2>
        <p>We’d love to hear from you!</p>
      </div>

      <div className="contact-right">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Email Address" />
        <textarea placeholder="Message"></textarea>
        <button>Send Message</button>
      </div> 
    </section>  
  );
}

export default Contact;