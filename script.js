var coinsData = [];

async function getCoinsData() {

    let data = await fetch(" https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false");
    let jsonData = await data.json();
    let tbody = document.getElementById("tbody");
    console.log(jsonData, "jsonFData")
    coinsData = jsonData;
    let value = jsonData.map((e) => {
        return `
      <tr>
        <td>
        <div class="coin-img">
        <img src=${e.image}  width="45px" height="45px" />
        <div  class="coin-name">
            ${e.name}
        </div>
        </div>
        </td>
        <td>${e.symbol.toUpperCase()}</td>
        <td>$${e.current_price}</td>
        <td>${e.market_cap}</td>
        <td style="color:${e.ath_change_percentage >= 0 ? "green" : "red"}">${e.ath_change_percentage}</td>
        <td> Mkr Cap: $${e.market_cap}</td>
      </tr>
    `;
    }).join("");
    tbody.innerHTML = value
    // console.log(value)

}
getCoinsData()

let searchInput = document.querySelector("#search_bar");

searchInput.addEventListener("input", () => {

    // const filterdData = coinsData.filter((e) => e.name.toLowerCase().startWith(searchInput.value.toLowerCase()) );
    const filterdData = coinsData.filter((e) =>
        e.name.toLowerCase().startsWith(searchInput.value.toLowerCase()) || e.symbol.toLowerCase().startsWith(searchInput.value.toLowerCase())
    );
    let tbody = document.getElementById("tbody");
    let value = filterdData.map((e) => {
        return `
      <tr>
        <td>
        <div class="coin-img">
        <img src=${e.image}  width="45px" height="45px" />
        <div  class="coin-name">
            ${e.name}
        </div>
        </div>
        </td>
        <td>${e.symbol.toUpperCase()}</td>
        <td>$${e.current_price}</td>
        <td>${e.market_cap}</td>
        <td style="color:${e.ath_change_percentage >= 0 ? "green" : "red"}">${e.ath_change_percentage
            }</td>
        <td> Mkr Cap: $${e.market_cap}</td>
      </tr>
    `;
    }).join("");
    tbody.innerHTML = value

});

var market_cap_number = 1;

function MarketCap() {

    let sortDataByMarkerCap = [];
    if (market_cap_number == 0) {
        sortDataByMarkerCap = coinsData.sort((a, b) => b.market_cap - a.market_cap);
    }
    else {
        sortDataByMarkerCap = coinsData.sort((a, b) => a.market_cap - b.market_cap);
    }

    let tbody = document.getElementById("tbody");
    let value = sortDataByMarkerCap.map((e) => {
        return `
      <tr>
        <td>
        <div class="coin-img">
        <img src=${e.image}  width="45px" height="45px" />
        <div  class="coin-name">
            ${e.name}
        </div>
        </div>
        </td>
        <td>${e.symbol.toUpperCase()}</td>
        <td>$${e.current_price}</td>
        <td>${e.market_cap}</td>
        <td style="color:${e.ath_change_percentage >= 0 ? "green" : "red"}">${e.ath_change_percentage}</td>
        <td> Mkr Cap: $${e.market_cap}</td>
      </tr>
    `;
    }).join("");
    tbody.innerHTML = value

    market_cap_number = market_cap_number == 0 ? 1 : 0;
}

var market_percantage = 1

function Percentage() {
    let sortDataBypercantage = [];
    if (market_cap_number == 0) {
        sortDataBypercantage = coinsData.sort((a, b) => b.ath_change_percentage - a.ath_change_percentage);
    }
    else {
        sortDataBypercantage = coinsData.sort((a, b) => a.ath_change_percentage - b.ath_change_percentage);
    }

    let tbody = document.getElementById("tbody");
    let value = sortDataBypercantage.map((e) => {
        return `
      <tr>
        <td>
        <div class="coin-img">
        <img src=${e.image}  width="45px" height="45px" />
        <div  class="coin-name">
            ${e.name}
        </div>
        </div>
        </td>
        <td>${e.symbol.toUpperCase()}</td>
        <td>$${e.current_price}</td>
        <td>${e.market_cap}</td>
        <td style="color:${e.ath_change_percentage
                >= 0 ? "green" : "red"}">${e.ath_change_percentage
            }</td>
        <td> Mkr Cap: $${e.market_cap}</td>
      </tr>
    `;
    }).join("");
    tbody.innerHTML = value

    market_cap_number = market_cap_number == 0 ? 1 : 0;
}