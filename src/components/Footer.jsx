
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-blue-400 from-purple-700 to-purple-500 text-gray-200 py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">

        {/* Column 1 - About */}
        <div>
          <h5 className="font-bold mb-5">E Cart</h5>
          <p>
            Designed and Built with all the love in the world by team with the help of our
            mentors, does CC BY 3.0.
          </p>
        </div>

        {/* Column 2 - Links */}
        <div>
          <h3 className="font-semibold mb-3">Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Landing Page</a></li>
            <li><a href="#" className="hover:text-white">Home Page</a></li>
            <li><a href="#" className="hover:text-white">History Page</a></li>
          </ul>
        </div>

        {/* Column 3 - Guides */}
        <div>
          <h3 className="font-semibold mb-3">Guides</h3>
          <ul className="space-y-2">
            <li><a href="https://react.dev" className="hover:text-white">React</a></li>
            <li><a href="https://react-bootstrap.github.io" className="hover:text-white">React Bootstrap</a></li>
            <li><a href="https://reactrouter.com" className="hover:text-white">React Router</a></li>
          </ul>
        </div>

        {/* Column 4 - Contact */}
        <div>
          <h3 className="font-semibold mb-3">Contacts Us</h3>
          <input
            type="email"
            placeholder="Enter Your Email Here..."
            className="w-full p-2 rounded-lg text-gray-800"
          />
          <div className="flex gap-4 mt-4 text-xl">
            <a href="https://www.facebook.com"><i className="fab fa-twitter"></i></a>
            <a href="https://www.instagram.com"><i className="fab fa-instagram"></i></a>
            <a href="https://www.facebook.com"><i className="fab fa-facebook-f"></i></a>
            <a href="https://www.linkedin.com"><i className="fab fa-linkedin-in"></i></a>
            <a href="https://github.com"><i className="fab fa-github"></i></a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center mt-8 text-sm">
        Copyright © May 2024 Batch, Media Player. Built with React.
      </div>
    </footer>
  );
};

export default Footer;
