

let row = document.querySelector(".row");

async function GetDatas() {
    try {
        let response = await axios.get("https://northwind.vercel.app/api/categories");
        let suppliers = response.data;
        ShowDatas(suppliers);
    }
    catch (error) {
        console.error(error.message);
    }
}
GetDatas();

function ShowDatas(suppliers) {
    suppliers.forEach(supplier => {
        row.innerHTML += `
            <div class="col">
      <div class="card" style="width: 18rem;">
  <img src="..." class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${supplier.id}</h5>
    <p class="card-text">${supplier.description}</p>
    <p class="card-text">${supplier.name}</p>
    <a href="detail.html?id=${supplier.id}" class="btn btn-primary">Detail</a>
    <a href="" data-id="${supplier.id}" class="btn btn-danger">Delete</a>
  </div>
</div>
    </div>`

        let deleteBtn = document.querySelectorAll(".btn-danger");
        deleteBtn.forEach(btn => {
            btn.addEventListener("click", async () => {
                let id = btn.getAttribute("data-id");
                await axios.delete(`https://northwind.vercel.app/api/categories/${id}`);
                btn.closest(".col").remove();
            })

        })
    })
}


let addForm = document.querySelector(".add-form");
let nameInput = document.querySelector("#name");
let descInput = document.querySelector("#description");

addForm.addEventListener("submit", async () => {
    let newCategory = {
        name: nameInput.value,
        description: descInput.value
    };
    console.log(newCategory);
    await axios.post("https://northwind.vercel.app/api/categories", newCategory)
    clearForm();
    GetDatas();
})

function clearForm() {
    nameInput.value = "";
    descInput.value = "";
}   


