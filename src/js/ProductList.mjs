import { renderListWithTemplate } from "./utils.mjs";

function productCardTemplate(product) {
  return `<li class="product-card">
    <a href="/product_pages/index.html?product=${product.Id}">
      <img src="${product.Images.PrimaryMedium}" alt="Image of ${product.Name}">
      <h3 class="card__brand">${product.Brand.Name}</h3>
      <h2 class="card__name">${product.NameWithoutBrand}</h2>
      <p class="product-card__price">$${product.FinalPrice}</p>
    </a>
  </li>`;
}

export default class ProductList {
  constructor(category, dataSource, listElement) {
    this.category = category;
    this.dataSource = dataSource;
    this.listElement = listElement;
  }

  async init() {
    // 1. Obtener los datos
    const list = await this.dataSource.getData(this.category);
    
    // 2. VALIDACIÓN: Solo renderizar si la lista existe y tiene elementos
    if (list && Array.isArray(list)) {
        this.renderList(list);
    } else {
        console.error("No se encontraron productos para la categoría:", this.category);
        this.listElement.innerHTML = "<li>No products found</li>";
    }

    // 3. Actualizar título (con el ID correcto de tu HTML)
    const titleElement = document.querySelector("#listing_title");
    if (titleElement) {
        titleElement.textContent = this.category;
    }
}

  renderList(list) {
    // const htmlStrings = list.map(productCardTemplate);
    // this.listElement.insertAdjacentHTML("afterbegin", htmlStrings.join(""));

    // apply use new utility function instead of the commented code above
    renderListWithTemplate(productCardTemplate, this.listElement, list);

  }
}