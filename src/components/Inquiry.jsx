import React, { useState } from 'react';

const Inquiry = ({ inquiryMessage, setInquiryMessage, styles }) => {
  // Added state hooks to capture form fields locally
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Your unique API payload with the key from image_bab4fa.png
    const formData = {
      access_key: "33dd0746-4fef-40bf-aeae-c197a90d236c",
      subject: `New Portal Loan Inquiry from ${fullName}`,
      from_name: "Annapolis Finance Portal",
      name: fullName,
      phone: phoneNumber,
      message: inquiryMessage,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        alert("Inquiry Sent Successfully!");
        // Reset all states back to empty strings
        setFullName("");
        setPhoneNumber("");
        setInquiryMessage("");
      } else {
        alert("Something went wrong. Please check your Web3Forms configuration.");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Failed to connect. Please check your network connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="inquire" className="inquiry-section">
      <div className="container py-5">
        <div className="row align-items-center g-5">

          {/* LEFT SIDE */}
          <div className="col-lg-6 text-center text-lg-start">
            <h2 className="fw-bold mb-3 inquiry-title" style={styles.afiBlueText}>
              Ready to Apply?
            </h2>

            <p className="mb-4 text-muted">
              Get fast approval and flexible loan options tailored to your needs.
              Our team ensures a smooth and secure process from start to finish.
            </p>

            <div className="inquiry-features">
              <div>✔ Fast Processing</div>
              <div>✔ Trusted & SEC Registered</div>
              <div>✔ Flexible Payment Terms</div>
              <div>✔ Dedicated Support Team</div>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="col-lg-6">
            <div className="card inquiry-card">

              <div className="inquiry-header text-center">
                <h4 className="mb-0">Get a Free Quote</h4>
              </div>

              <div className="card-body p-4 p-md-5">
                <form onSubmit={handleSubmit}>

                  <input
                    type="text"
                    className="form-control inquiry-input mb-3"
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />

                  <input
                    type="tel"
                    className="form-control inquiry-input mb-3"
                    placeholder="Phone Number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    required
                  />

                  <textarea
                    className="form-control inquiry-input mb-3"
                    rows="3"
                    placeholder="How can we help you?"
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    required
                  ></textarea>

                  <button 
                    type="submit" 
                    className="btn inquiry-btn w-100 fw-bold"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "SENDING..." : "SUBMIT INQUIRY"}
                  </button>

                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Inquiry;