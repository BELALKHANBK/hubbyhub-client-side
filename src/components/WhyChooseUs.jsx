import { Slide, Fade, Zoom } from "react-awesome-reveal";

const WhyChooseUs = () => {
  return (
    <div className="text-center py-10 px-4 bg-white dark:bg-gray-900 dark:text-white">
      {/* Slide Animation */}
      <Slide
        direction="left"   // কোন দিক থেকে আসবে
        delay={30}         // ৩০০ মিলিসেকেন্ড দেরি করে শুরু
        duration={10}     // ১ সেকেন্ড ধরে চলবে
        triggerOnce={false} // বারবার চলবে
      >
        <h2 className="text-3xl font-bold text-blue-600 mb-4">Why Choose HobbyHub?</h2>
      </Slide>

      {/* Fade Animation */}
      <Fade
        delay={500}
        duration={1200}
        triggerOnce={false}
      >
        <p className="text-gray-700 dark:text-gray-300 mb-6 max-w-xl mx-auto">
          HobbyHub connects like-minded people based on shared passions. Join groups, make friends, and stay inspired!
        </p>
      </Fade>

      {/* Zoom Animation */}
      <Zoom
        delay={700}
        duration={800}
        triggerOnce={false}
      >
        <img
          src="https://i.ibb.co/tpDSffqW/download-1.jpg"
          alt="Join now"
          className="rounded-xl shadow-lg mx-auto w-full max-w-md"
        />
      </Zoom>
    </div>
  );
};

export default WhyChooseUs;
