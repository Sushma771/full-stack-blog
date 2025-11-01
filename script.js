// Posts data with images & authors
const posts = [
  {
    id: "post1",
    title: "Learning Web Development",
    content: "Starting with HTML, CSS, and JS has been an amazing experience! I learned how to structure web pages, style them beautifully, and add interactivity using JavaScript.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    author: "Sushma",
    authorImg: "https://i.pravatar.cc/150?img=32"
  },
  {
    id: "post2",
    title: "Building My First Project",
    content: "I created a real-time blog using only HTML, CSS, and JS. It includes a comment section that saves user comments even after refreshing using Local Storage!",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    author: "Sushma",
    authorImg: "https://i.pravatar.cc/150?img=47"
  },
  {
    id: "post3",
    title: "Tips for Beginners",
    content: "Start small, practice daily, and never fear making mistakes. Each error helps you grow and become a better developer!",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    author: "Sushma",
    authorImg: "https://i.pravatar.cc/150?img=49"
  }
];

const postsContainer = document.getElementById("postsContainer");
const searchBar = document.getElementById("searchBar");

// Render posts dynamically
function renderPosts(filteredPosts) {
  postsContainer.innerHTML = "";
  filteredPosts.forEach(post => {
    const card = document.createElement("div");
    card.classList.add("post-card");
    card.innerHTML = `
      <img src="${post.image}" alt="${post.title}">
      <div class="post-info">
        <h3>${post.title}</h3>
        <p>${post.content.substring(0, 80)}...</p>
        <div class="author">
          <img src="${post.authorImg}" alt="author">
          <span>${post.author}</span>
        </div>
      </div>
    `;
    card.addEventListener("click", () => openPost(post.id));
    postsContainer.appendChild(card);
  });
}

renderPosts(posts);

// Search filter
searchBar.addEventListener("input", e => {
  const value = e.target.value.toLowerCase();
  const filtered = posts.filter(p => p.title.toLowerCase().includes(value));
  renderPosts(filtered);
});

// Post page logic
function openPost(postId) {
  const post = posts.find(p => p.id === postId);
  document.querySelector(".posts-section").classList.add("hidden");
  document.getElementById("postContent").classList.add("active");
  document.getElementById("postDisplay").innerHTML = `
    <img src="${post.image}" alt="${post.title}">
    <h2>${post.title}</h2>
    <p>${post.content}</p>
    <div class="author">
      <img src="${post.authorImg}" alt="author">
      <span>Written by ${post.author}</span>
    </div>
  `;
  loadComments(postId);
}

function goBack() {
  document.querySelector(".posts-section").classList.remove("hidden");
  document.getElementById("postContent").classList.remove("active");
}

// Comment system
const sendBtn = document.getElementById("sendBtn");
const clearBtn = document.getElementById("clearComments");
const username = document.getElementById("username");
const usercomment = document.getElementById("usercomment");
const commentList = document.getElementById("commentList");
let currentPost = null;

function loadComments(postId) {
  currentPost = postId;
  const saved = JSON.parse(localStorage.getItem(`comments_${postId}`)) || [];
  commentList.innerHTML = "";
  saved.forEach(addCommentToDOM);
}

function addCommentToDOM({ name, comment, time }) {
  const commentBox = document.createElement("div");
  commentBox.classList.add("comment");
  commentBox.innerHTML = `<strong>${name}</strong> <span style="font-size:12px; color:#555;">(${time})</span><p>${comment}</p>`;
  commentList.prepend(commentBox);
}

sendBtn.addEventListener("click", () => {
  const name = username.value.trim();
  const comment = usercomment.value.trim();
  if (!name || !comment) {
    alert("Please fill both fields!");
    return;
  }

  const newComment = { name, comment, time: new Date().toLocaleString() };
  const comments = JSON.parse(localStorage.getItem(`comments_${currentPost}`)) || [];
  comments.unshift(newComment);
  localStorage.setItem(`comments_${currentPost}`, JSON.stringify(comments));
  addCommentToDOM(newComment);
  username.value = "";
  usercomment.value = "";
});

clearBtn.addEventListener("click", () => {
  if (confirm("Delete all comments for this post?")) {
    localStorage.removeItem(`comments_${currentPost}`);
    commentList.innerHTML = "";
  }
});
