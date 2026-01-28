import{r as s}from"./utils-igZMD9BQ.js";function i(t){return`<li class="product-card">
    <a href="product_pages/index.html?product=${t.Id}">
      <img src="${t.Images.PrimaryMedium}" alt="Image of ${t.Name}">
      <h3 class="card__brand">${t.Brand.Name}</h3>
      <h2 class="card__name">${t.NameWithoutBrand}</h2>
      <p class="product-card__price">$${t.FinalPrice}</p>
    </a>
  </li>`}class n{constructor(a,e,r){this.category=a,this.dataSource=e,this.listElement=r}async init(){const a=await this.dataSource.getData(this.category);this.renderList(a),document.querySelector(".title").textContent=this.category}renderList(a){s(i,this.listElement,a)}}export{n as P};
