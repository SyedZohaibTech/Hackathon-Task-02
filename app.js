async function findBestPrice() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();

  if (!keyword) {
    alert("Enter product name");
    return;
  }

  const response = await fetch("products.json");
  const data = await response.json();

  const results = data.filter(p =>
    p.title.toLowerCase().includes(keyword)
  );

  if (results.length === 0) {
    alert("No product found");
    return;
  }

  results.sort((a, b) => a.price - b.price);

  const bestPrice = results[0].price;

  const tableBody = document.querySelector("#resultTable tbody");
  tableBody.innerHTML = "";

  results.forEach(p => {
    const row = document.createElement("tr");

    if (p.price === bestPrice) {
      row.classList.add("best");
    }

    row.innerHTML = `
      <td>${p.website}</td>
      <td>${p.title}</td>
      <td>${p.price}</td>
    `;

    tableBody.appendChild(row);
  });

  document.getElementById("resultTable").style.display = "table";
}
