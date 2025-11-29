// src/pages/Verify/Verify.jsx
import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./Verify.css";

const Verify = () => {
  const [searchParams] = useSearchParams();
  const success = searchParams.get("success");
  const navigate = useNavigate();

  useEffect(() => {
    if (success === "true") {
      navigate("/myorders");
    } else {
      navigate("/");
    }
  }, [success, navigate]);

  return (
    <div className="verify">
      <div className="spinner"></div>
    </div>
  );
};

export default Verify;
