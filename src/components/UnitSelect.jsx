import Select from "react-select";

const option = [
  { value: "metric", label: "Celsius ℃" },
  { value: "imperial", label: "Fahrenheit ℉" },
];

function UnitSelect({ unit, onChange }) {
  return (
    <Select
      option={option}
      value={option.find((option) => option.value === unit)}
      onChange={(option) => onChange(option.value)}
      isSearchhable={false}
    />
  );
}
export default UnitSelect;
