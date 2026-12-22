function calculate(operator) {
  const firstInput = document.getElementById("num1").value;
  const secondInput = document.getElementById("num2").value;
  const result = document.getElementById("result");

  if (firstInput === "" || secondInput === "") {
    result.textContent = "Please enter both numbers.";
    return;
  }

  const a = Number(firstInput);
  const b = Number(secondInput);
  let answer;

  if (operator === "+") {
    answer = a + b;
  } else if (operator === "-") {
    answer = a - b;
  } else if (operator === "*") {
    answer = a * b;
  } else if (operator === "/") {
    if (b === 0) {
      result.textContent = "Cannot divide by zero.";
      return;
    }
    answer = a / b;
  }

  result.textContent = "Result: " + answer;
}
