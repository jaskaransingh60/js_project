let userInput = document.querySelector(".usernameinp");
let searchBtn = document.querySelector(".search");
let card = document.querySelector(".card");

function getProfileData(username) {
  return fetch(`https://api.github.com/users/${username}`).then((raw) => {
    if (!raw.ok) throw new Error("User not Found!");
    return raw.json();
  });
}

function getRepos(username) {
  return fetch(
    `https://api.github.com/users/${username}/repos?sort=updated`
  ).then((raw) => {
    if (!raw.ok) throw new Error("Failed to fetch repos");
    return raw.json();
  });
}

function createCard(details) {
  console.log(details);
  let data = ` <div class="flex-shrink-0">
          <img src="${details.avatar_url}" alt="GitHub User Avatar"
            class="w-32 h-32 rounded-full object-cover border border-gray-300" />
        </div>

        <!-- User Info -->
        <div class="flex-1 text-left">
          <h3 class="text-xl font-bold text-gray-800">${details.blog}</h3>
          <p class="text-gray-600">${details.bio ? details.bio : ""}</p>

          <div class="grid grid-cols-3 gap-6 mt-4 text-center">
            <div>
              <p class="text-lg font-bold text-gray-800">${
                details.public_repos
              }</p>
              <p class="text-sm text-gray-500">Repos</p>
            </div>
            <div>
              <p class="text-lg font-bold text-gray-800">${
                details.followers
              }</p>
              <p class="text-sm text-gray-500">Followers</p>
            </div>
            <div>
              <p class="text-lg font-bold text-gray-800">${
                details.following
              }</p>
              <p class="text-sm text-gray-500">Following</p>
            </div>
          </div>


        </div>`;

  card.innerHTML = data;
}

searchBtn.addEventListener("click", function (e) {
  e.preventDefault();
  let username = userInput.value.trim();
  if (username.length > 0) {
    getProfileData(username).then((data) => createCard(data));
  } else {
    alert("Please enter a username");
  }
});
