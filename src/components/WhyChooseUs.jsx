import React from 'react';

const WhyChooseUs = () => {
    return (
        <div>
            <section className="py-12 bg-[#f0f9ff] text-gray-800">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-6">🌟 Why Choose HobbyHub?</h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-2">Find Your People</h3>
            <p>Connect with hobby enthusiasts in your area who share your passion.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-2">Easy Group Creation</h3>
            <p>Create your own hobby group and start meeting like-minded friends.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-2">Stay Active & Inspired</h3>
            <p>Join ongoing groups and stay motivated to explore your hobbies.</p>
          </div>
        </div>
      </div>
    </section> 
        </div>
    );
};

export default WhyChooseUs;