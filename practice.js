let count=0;//To track items
//CREATE
function createItem()
{
    count++;
    let div=document.createElement("div");
    div.className="item";
    div.setAttribute("id","item-"+count);
    div.innerHTML="item "+count;
    document.getElementById("section").appendChild(div);
}
//READ
function readElements()
{
    let section=document.getElementById("section");
    let items=section.getElementsByClassName("item");
    console.log("Reading items...");
    for(let item of items)
    {
        console.log(item.textContent);
    }
    alert("Check console (F12) to see items list! ");
}
//UPDATE
function updateElement()
{
    let section=document.getElementById("section");
    let firstItem=section.querySelector(".item");
    if(firstItem)
    {
        firstItem.innerHTML="<b>Updated Item</b>"
    }
    else{
        alert("No items to update! ");
    }
}
//DELETE
function deleteElement()
{
    let section=document.getElementById("section");
    let lastItem=section.querySelector(".item:last-child");
    if(lastItem)
    {
        section.removeChild(lastItem);
    }
    else{
        alert("No items to delete!");
    }
}