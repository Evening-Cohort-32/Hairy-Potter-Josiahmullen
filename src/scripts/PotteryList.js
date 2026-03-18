import { usePottery, sellPottery } from "./PotteryCatalog.js"

// PotteryList: return a single string containing all pottery HTML
// If running in a browser, also insert that HTML into
// <article class="potteryList"> to display on the page.
export function PotteryList(pieces) {
  if (!pieces) {
    pieces = usePottery()
  }
  // HTML used for tests / Node environment: minimal sections without images or buttons
  const nodeHtml = pieces
    .map(p => {
  const priceHtml = "price" in p ? `<div class="pottery__price">Price is $${p.price}</div>` : ""
  return `<section class="pottery" id="pottery--${p.id}"><h2 class="pottery__shape">${p.shape}</h2><div class="pottery__properties">Item weighs ${p.weight} grams and is ${p.height} cm in height</div>${priceHtml}</section>`
    })
    .join("")

  // Browser HTML: include images and Sell buttons
  const browserHtml = pieces
    .map(p => {
  const priceHtml = "price" in p ? `<div class="pottery__price">Price is $${p.price}</div>` : ""
  const imgSrc = imageForShape(p.shape)

  return `<section class="pottery" id="pottery--${p.id}"><img class="pottery__image" src="${imgSrc}" alt="${p.shape}" /><h2 class="pottery__shape">${p.shape}</h2><div class="pottery__properties">Item weighs ${p.weight} grams and is ${p.height} cm in height</div>${priceHtml}<button class="pottery__sell-button" data-id="${p.id}">Sell</button></section>`
    })
    .join("")

  if (typeof document !== "undefined") {
    const article = document.querySelector("article.potteryList") || document.createElement("article")
    if (!article.classList || !article.classList.contains("potteryList")) {
      article.className = "potteryList"
      document.body.appendChild(article)
    }
  article.innerHTML = browserHtml

    // Attach click handlers for Sell buttons
    article.querySelectorAll(".pottery__sell-button").forEach(btn => {
      btn.addEventListener("click", (evt) => {
        const id = parseInt(evt.currentTarget.getAttribute("data-id"), 10)
        sellPottery(id)
        // Re-render the article with updated catalog
        const updated = usePottery()
        PotteryList(updated)
      })
    })
  }

  return typeof document === "undefined" ? nodeHtml : browserHtml
}

// Return an inline SVG data URI for the supplied shape. These are placeholders


function imageForShape(shape) {
  const base = encodeURIComponent
  switch ((shape || "").toLowerCase()) {
    case "mug":
      return `data:image/svg+xml;utf8,${base(`<svg xmlns='http://www.w3.org/2000/svg' width='200' height='140' viewBox='0 0 200 140'><rect rx='10' ry='10' width='200' height='140' fill='%23f7f3e9'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='18' fill='%23222'>MUG</text></svg>`)} `
    case "platter":
      return `data:image/svg+xml;utf8,${base(`<svg xmlns='http://www.w3.org/2000/svg' width='200' height='140'><rect rx='10' ry='10' width='200' height='140' fill='%23e8f7f3'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='18' fill='%23222'>PLATTER</text></svg>`)} `
    case "vase":
      return `data:image/svg+xml;utf8,${base(`<svg xmlns='http://www.w3.org/2000/svg' width='200' height='140'><rect rx='10' ry='10' width='200' height='140' fill='%23fff0e6'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='18' fill='%23222'>VASE</text></svg>`)} `
    case "snowflake":
      return `data:image/svg+xml;utf8,${base(`<svg xmlns='http://www.w3.org/2000/svg' width='200' height='140'><rect rx='10' ry='10' width='200' height='140' fill='%23eef6ff'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%23222'>SNOWFLAKE</text></svg>`)} `
    case "bowl":
      return `data:image/svg+xml;utf8,${base(`<svg xmlns='http://www.w3.org/2000/svg' width='200' height='140'><rect rx='10' ry='10' width='200' height='140' fill='%23fff7e6'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='18' fill='%23222'>BOWL</text></svg>`)} `
    default:
      return `data:image/svg+xml;utf8,${base(`<svg xmlns='http://www.w3.org/2000/svg' width='200' height='140'><rect rx='10' ry='10' width='200' height='140' fill='%23f0f0f0'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%23222'>POTTERY</text></svg>`)} `
  }
}
debugger