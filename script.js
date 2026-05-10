const btn = document.getElementById("btn");
const jokeText = document.getElementById("joke");
const topicSelect = document.getElementById("topic");
const copyBtn = document.getElementById("copyBtn");


// Fetch Joke Function
async function getJoke() {

  const topic = topicSelect.value;

  // Validation
  if (topic === "") {

    jokeText.innerText =
      "Please select a joke category!";

    return;
  }

  // Loading Text
  jokeText.innerText =
    "Loading joke... 😂";

  try {

    const response = await fetch(
      `https://v2.jokeapi.dev/joke/${topic}?type=single`
    );

    const data = await response.json();

    // API Error
    if (data.error) {

      jokeText.innerText =
        "Could not fetch joke!";

      return;
    }

    // Display Joke
    jokeText.innerText =
      data.joke;

  }

  catch (error) {

    jokeText.innerText =
      "Failed to fetch joke!";
  }
}


// Generate Joke Button
btn.addEventListener(
  "click",
  getJoke
);


// Copy Joke Button
copyBtn.addEventListener(
  "click",

  () => {

    navigator.clipboard.writeText(
      jokeText.innerText
    );

    copyBtn.innerText =
      "Copied!";

    setTimeout(() => {

      copyBtn.innerText =
        "Copy Joke";

    }, 2000);

  }

);