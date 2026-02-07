import { getLocalStorage } from "./utils.mjs";
import ExternalServices from "./ExternalServices.mjs";

const services = new ExternalServices();


function formDataToJSON(formElement) {    
  const formData = new FormData(formElement),
    convertedJSON = {};

  formData.forEach(function (value, key) {
    convertedJSON[key] = value;
  });

  return convertedJSON;
}


function packageItems(items) {
  const simplifiedItems = items.map((item) => {
    return {
      id: item.Id,
      price: item.FinalPrice,
      name: item.Name,
      quantity: 1,
    };
  });
  return simplifiedItems;
}

export default class CheckoutProcess {
  constructor(key, outputSelector) {
    this.key = key;
    this.outputSelector = outputSelector;
    this.list = [];
    this.itemTotal = 0;
    this.shipping = 0;
    this.tax = 0;
    this.orderTotal = 0;
  }

  init() {
    this.list = getLocalStorage(this.key) || [];
    this.calculateItemSummary();
  }

  calculateItemSummary() {
    const subtotalElement = document.querySelector(`${this.outputSelector} #subtotal`);
    
    this.itemTotal = this.list.reduce((sum, item) => sum + item.FinalPrice, 0);
    subtotalElement.innerText = `$${this.itemTotal.toFixed(2)}`;
  }

  calculateOrderTotal() {
    // 1. Tax: 6% 
    this.tax = this.itemTotal * 0.06;

    // 2. Shipping
    if (this.list.length > 0) {
      this.shipping = 10 + (this.list.length - 1) * 2;
    }

    // 3. Total 
    this.orderTotal = (
      parseFloat(this.itemTotal) + 
      parseFloat(this.tax) + 
      parseFloat(this.shipping)
    ).toFixed(2);

    this.displayOrderTotals();
  }

  displayOrderTotals() {
    const taxElement = document.querySelector(`${this.outputSelector} #tax`);
    const shippingElement = document.querySelector(`${this.outputSelector} #shipping`);
    const totalElement = document.querySelector(`${this.outputSelector} #orderTotal`);

    taxElement.innerText = `$${this.tax.toFixed(2)}`;
    shippingElement.innerText = `$${this.shipping.toFixed(2)}`;
    totalElement.innerText = `$${this.orderTotal}`;
  }

  async checkout() {
    const formElement = document.forms["checkout-form"];
    const json = formDataToJSON(formElement);

    
    json.orderDate = new Date();
    json.orderTotal = this.orderTotal;
    json.tax = this.tax;
    json.shipping = this.shipping;
    json.items = packageItems(this.list);

    console.log("Enviando orden:", json);
    
    try {
      const res = await services.checkout(json);
      console.log("Respuesta del servidor:", res);
  
    } catch (err) {
      console.log(err);
    }
  }
}