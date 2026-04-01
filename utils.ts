export const getAgeGroupColor = (age: number): string => {
  if (age >= 50) {
    return "green";
  }
  if (age >= 40) {
    return "yellow";
  }
  if (age >= 30) {
    return "blue";
  }
  return "red";
};
