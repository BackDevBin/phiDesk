import React from "react";
import "./CustomerFeedback.css";
import { useEffect, useState } from "react";

function CustomerFeedback() {
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const reviews = [
    {
      id: 1,
      review:
        "Amazing service! The team was professional and delivered exactly what I needed.",
      photo:
        "https://4611466.fs1.hubspotusercontent-na1.net/hubfs/4611466/1674150116892.jpeg",
      name: "Sarah Johnson",
      role: "Product Manager at Google",
    },
    {
      id: 2,
      review:
        "Great experience from start to finish. Highly recommended for quality work.",
      photo:
        "https://4611466.fs1.hubspotusercontent-na1.net/hubfs/4611466/donaldmiller.jpg",
      name: "Michael Brown",
      role: "Founder at Microsoft",
    },
    {
      id: 3,
      review:
        "The quality was outstanding and communication was excellent throughout the project.",
      photo: "https://i.pravatar.cc/150?img=3",
      name: "Emily Davis",
      role: "UX Designer at Adobe",
    },
    {
      id: 4,
      review:
        "Very impressed with the results. Fast delivery and excellent attention to detail.",
      photo: "https://i.pravatar.cc/150?img=4",
      name: "James Wilson",
      role: "Developer at Amazon",
    },
  ];

  return (
    <div className="customer-container">
      <div className="customer-img_one">
        <img
          src="https://belaysolutions.com/hubfs/Landing%20Page%20Assets/Images/quote-open.svg"
          alt=""
        />
      </div>

      <div className="review-wrapper">
        <div className="review-item" key={reviews[currentReview].id}>
          <h1>{reviews[currentReview].review}</h1>

          <div className="review-user">
            <img
              src={reviews[currentReview].photo}
              alt={reviews[currentReview].name}
            />

            <div>
              <h4>{reviews[currentReview].name}</h4>
              <span>{reviews[currentReview].role}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="customer-img-shadow">
        <img
          src="https://belaysolutions.com/hubfs/Landing%20Page%20Assets/Images/quote-open.svg"
          alt=""
        />
      </div>
    </div>
  );
}

export default CustomerFeedback;
