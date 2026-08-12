const categories = document.querySelectorAll('.item');
console.log(`Number of categories: ${categories.length}`);
categories.forEach(category => {
  const catTitle = category.querySelector('h2').textContent;
  const catItems = category.querySelectorAll('li').length;
  console.log(`Category: ${catTitle}`);
  console.log(`Elements: ${catItems}`);
});
