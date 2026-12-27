let url = "https://dummyjson.com/posts";
let posts;

const main = document.querySelector("main");

function creatElements(post) {
  const tags = [...post.tags];
  const reactions = post.reactions;

  // const creatPostsContainer = document.createElement("section")
  const createPostContainer = document.createElement("section");
  const createTitle = document.createElement("h3");
  const createDescription = document.createElement("div");
  const creatBody = document.createElement("p");
  const creatShowMoreBtn = document.createElement("button");
  const createStatusContainer = document.createElement("div");
  const createReactionsBox = document.createElement("div");
  const createLikeBox = document.createElement("div");
  const createDislike = document.createElement("div");
  const createTagsContainer = document.createElement("div");

  // const postsContainer = main.appendChild(creatPostsContainer)
  const postContainer = main.appendChild(createPostContainer);
  postContainer.className = "post-container";

  const title = postContainer.appendChild(createTitle);
  title.textContent = post.title;
  title.className = "post-title";
  const description = postContainer.appendChild(createDescription);
  description.className = "description";
  const body = description.appendChild(creatBody);
  body.textContent = post.body;
  body.className = "body";

  const showMoreBtn = description.appendChild(creatShowMoreBtn);
  showMoreBtn.className = "show-more-btn";

  const fullText = body.textContent;
  const shortText = fullText.slice(0, 163);

  body.textContent = shortText + "...";
  showMoreBtn.textContent = "show more ▼";

  showMoreBtn.addEventListener("click", () => {
    if (showMoreBtn.textContent === "show more ▼") {
      postContainer.classList.add("active");
      body.textContent = fullText;
      showMoreBtn.textContent = "show less ▲";
      body.classList.add("expanded");
    } else {
      body.textContent = shortText + "...";
      postContainer.classList.remove("active");
      showMoreBtn.textContent = "show more ▼";
      body.classList.remove("expanded");
    }
  });
  const statusContainet = postContainer.appendChild(createStatusContainer);
  statusContainet.className = "post-status-container";
  const reactionsBox = statusContainet.appendChild(createReactionsBox);
  reactionsBox.className = "reactions-box";
  const likeBox = reactionsBox.appendChild(createLikeBox);
  likeBox.textContent = reactions.likes;
  likeBox.className = "post-likes";
  const dislike = reactionsBox.appendChild(createDislike);
  dislike.textContent = reactions.dislikes;
  dislike.className = "post-dislikes";
  const tagsContainer = statusContainet.appendChild(createTagsContainer);
  tagsContainer.className = "tags-container";

  for (let i = 0; i < tags.length; i++) {
    const tag = document.createElement("div");

    tag.textContent = tags[i];
    tag.className = "tag";

    tagsContainer.appendChild(tag);
  }
}

function reanderPost(posts) {
  posts.forEach((post) => {
    creatElements(post);
  });
}
async function findUrl() {
  const response = await fetch(url);
  const data = await response.json();
  posts = data.posts;
  reanderPost(posts);
}
findUrl();
