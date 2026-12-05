function DateDisplay() {
  const date = new Date();

  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return <div className="date-display">{formattedDate}</div>;
}

export default DateDisplay;
