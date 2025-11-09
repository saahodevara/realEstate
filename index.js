import { placeholderPropertyObj } from "./proprties/placeHolder.js"
import { propertyForSaleArr } from "./proprties/propertyForSaleArr.js"


function getPropertyHtml(propertyies = placeholderPropertyObj)
{
return propertyies.map((property) => 
{
 const {propertyLocation,priceGBP,comment,roomsM2,image} = property;
    const totalM2 = roomsM2.reduce((total,cur)=>total+cur)
    return `
    <section class="card">
    <img src="./images/${image}">
    <div class="card-right">
        <h2>${propertyLocation}</h2>
        <h3>${priceGBP}</h3>
        <p>${comment}</p>
        <h3>TOTAL SIZE IN SQUARE METRES m&sup2; : ${totalM2}</h3>
    </div>
    </section>
 `
})
}

/***** Modify 👇 by adding an argument to the function call ONLY. *****/
document.getElementById('container').innerHTML = getPropertyHtml(propertyForSaleArr)