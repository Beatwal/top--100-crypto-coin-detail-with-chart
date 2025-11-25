
   function update(){ const ctx = document.getElementById('myChart');
  let coin=document.querySelector(".logoandifo")
  let myChart=undefined;
  coinelement=coin.getAttribute("id")
  let buttons=document.querySelectorAll(".button")


  

  async function createChart(days) {
    const res = await axios.get(`https://api.coingecko.com/api/v3/coins/${coinelement}/market_chart?vs_currency=usd&days=${days}`);
    const data = res.data.prices;
    const pricesOnly = data.map(p => p[1]);
    const labels = data.map((_, index) => index);
    if (myChart) myChart.destroy();
      

   
   
    myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: `${coinelement} Price`,
                data: pricesOnly,
                borderWidth: 1,
                fill: false,
                pointRadius: 0
            }]
        },
        options: {
            plugins: { legend: { display: false } }
        }
    });
    
}

  buttons.forEach(async (button) => {
    button.addEventListener("click", async () => {
        
           
        
        if (button.value==="1d"){
             createChart(1)
           

        } else if (button.value==="1w"){
         
            createChart(7)  
               
        } else if(button.value==="1m"){
            createChart(30)
            
             
        }else{
         createChart(365)
        

        }
       
      
    });
});
createChart(1)}
update()
setInterval(update,1000*60)
