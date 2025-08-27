const { parse } = require("node-html-parser");

async function getHTML() {
  const response = await fetch("https://news.ycombinator.com/");
  const html = await response.text();
  return html;
}

(async () => {
  const html = await getHTML();
  const root = parse(html);
  const table = root.querySelector("#hnmain #bigbox");

  const titles = table
    .querySelectorAll("tr.submission span.titleline > a")
    .map((post) => post.childNodes[0].rawText);
  const links = table
    .querySelectorAll("tr.submission span.titleline > a")
    .map((post) => post.getAttribute("href"));
  const points = table
    .querySelectorAll("tr span.subline > span.score")
    .map((post) =>
      parseInt(post.childNodes[0].rawText.split(" ")[0] || "0", 10)
    );

  const result = titles.map((title, index) => ({
    position: index + 1,
    title,
    points: points[index],
    link: links[index],
  }));

  console.log(result);
})();
