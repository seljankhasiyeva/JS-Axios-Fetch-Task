let id=window.location.search.slice(4)

async function getData() {
    let result = await axios.get(`https://northwind.vercel.app/api/categories/${id}`);
    let data=result.data;
    showData(data);
}
getData();

let card=document.querySelector(".card");
function showData(data) {
    card.innerHTML=`<div class="card-header">
    ${data.id}
  </div>
  <div class="card-body">
    <h5 class="card-title">${data.name}</h5>
    <p class="card-text">${data.description}</p>
  </div>
  <div class="card-footer text-body-secondary">
    2 days ago
  </div>`
}