const textInput = document.getElementById("text-input");
const checkBtn = document.getElementById("check-btn");
const resultDiv = document.getElementById("result");

checkBtn.addEventListener("click", () => {
  let input = textInput.value;

  // 1. If empty, show alert
  if (input === "") {
    alert("Please input a value");
    return;
  }

  // 2. Keep original input for display
  const originalInput = input;

  // 3. Clean the input: remove non-alphanumeric and lowercase
  const cleanStr = input.replace(/[^A-Za-z0-9]/g, "").toLowerCase();

  // 4. Reverse the cleaned string
  const reversedStr = cleanStr.split("").reverse().join("");

  // 5. Check palindrome
  let resultMsg = `${originalInput} ${
    cleanStr === reversedStr ? "is" : "is not"
  } a palindrome.`;

  // 6. Show result
  resultDiv.textContent = resultMsg;
});
