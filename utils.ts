export const getAgeGroupColor = (age: number): string => {
  if (age >= 50) {
    return "#32a852";
  }
  if (age >= 40) {
    return "#f9c922";
  }
  if (age >= 30) {
    return "#3b60c4";
  }
  return "#c92920";
};
