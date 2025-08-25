import React from "react";
import CountUp from "react-countup";
interface CountUpProps {
  end: string;
}
const TimeCount: React.FC<CountUpProps> = ({ end }) => {
  const parts = end?.split(/[\./]/);
  return (
    <>
      {parts?.map((part, index) => (
        <React.Fragment key={index}>
          <CountUp end={parseInt(part, 10)} />
          {index < parts.length - 1 && (end.includes(".") ? "." : "/")}
        </React.Fragment>
      ))}
    </>
  );
};  
export default TimeCount;
