
const FormatChange = ({change}) => {
     if (!change) return null;
  const [value, percent] = change.split(" "); // "+30" and "(+23.2%)"

  return (
    <span>
      <span className="text-green-500">{value}</span>
      <span className="text-gray-400">{percent}</span>
    </span>
  );
};

export default FormatChange
