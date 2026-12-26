
import React from "react";
import ServiceHeading from "../ServiceHeading/ServiceHeading";
import "./VirtualPage.css";
import va_cover from "../../../assets/va_cover.png"
import VirtualBenefits from "./VirtualBenefits";

const VirtualPage = () => {
  const vertualHeadContent = {
    title: "I need a partner who will Align my calendar with my priorities",
    description:
      "A dedicated human assistant — not software, not an AI chatbot. phiDESK connects you with a skilled Virtual Assistant who can take care of the tasks that slow you down, including inbox and calendar management, web research, data entry, customer follow-ups, project coordination, and day-to-day administrative work so you can focus on growing your business.",
    image: va_cover,
    buttonText: "HIRE YOUR TEAM"
  };

  return (
    <div className="vertual-page-container">
      <ServiceHeading
        title={vertualHeadContent.title}
        description={vertualHeadContent.description}
        image={vertualHeadContent.image}
        buttonText={vertualHeadContent.buttonText}
      />
      <VirtualBenefits></VirtualBenefits>
    </div>
  );
};

export default VirtualPage;
