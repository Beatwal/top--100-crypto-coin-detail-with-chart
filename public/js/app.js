

async function update() {
  try {
    const response = await axios.get(
      "https://api.coingecko.com/api/v3/coins/markets",
      {
        params: {
          vs_currency: "usd",
          order: "market_cap_desc",
          per_page: 100,
          page: 1,
          sparkline: false,
        },
      }
    );
    const ApiData = response.data;
    const image = document.querySelectorAll("img");
    const price = document.querySelectorAll(".price");
    const crpname = document.querySelectorAll(".name");
    const percent=document.querySelectorAll(".percent");
    const marketcp=document.querySelectorAll(".mcap")
    const volume=document.querySelectorAll(".volume")
    const supply=document.querySelectorAll(".supply")
   

    image.forEach((cell, index) => {
      cell.src = ApiData[index].image;
    
    });
    crpname.forEach((cell, index) => {
      cell.textContent = ApiData[index].name;
    
    });

    price.forEach((e, index) => {
      e.textContent = ApiData[index].current_price;
      
    });
    percent.forEach((cell,index)=>{
      if((ApiData[index].price_change_percentage_24h)===0 || (ApiData[index].price_change_percentage_24h) === null){
        cell.textContent=0
      }
      else{
           cell.textContent=(ApiData[index].price_change_percentage_24h).toFixed(2)+"%"
      }
     
        
        
    })
marketcp.forEach((cell,index)=>{
    cell.textContent=ApiData[index].market_cap
   
    
})
volume.forEach((cell,index)=>{
    cell.textContent=ApiData[index].total_volume
   
    
})
supply.forEach((cell,index)=>{
    cell.textContent=ApiData[index].total_supply.toFixed(2)
   
    
})


  } catch (error) {
  throw new Error("Something is wrong"+ error.message)
  }
}
update();
setInterval(update, 60 * 1000);
